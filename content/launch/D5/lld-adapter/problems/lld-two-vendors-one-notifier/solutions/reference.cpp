#include <bits/stdc++.h>
using namespace std;

struct Notifier {
    virtual ~Notifier() = default;
    virtual string send(const string& to, const string& text) = 0;
};

using Log = shared_ptr<vector<string>>;

struct SmsVendor {
    Log log;
    set<string> known;
    string trouble;
    int left = 0, tickets = 0;

    explicit SmsVendor(Log log) : log(move(log)) {}

    int submit(const string& text, const vector<string>& numbers) {
        string row = "submit:" + text + ":";
        bool all = true;
        for (size_t i = 0; i < numbers.size(); i++) {
            row += (i ? "," : "") + numbers[i];
            all = all && known.count(numbers[i]) > 0;
        }
        log->push_back(row);
        if (left > 0) {
            left--;
            return trouble == "busy" ? -2 : -7;
        }
        return all ? ++tickets : -1;
    }
};

struct ChatError : runtime_error {
    string code;
    explicit ChatError(const string& code) : runtime_error(code), code(code) {}
};

struct ChatVendor {
    Log log;
    set<string> known;
    string trouble;
    int left = 0, sessions = 0;

    explicit ChatVendor(Log log) : log(move(log)) {}

    int open(const string& user) {
        log->push_back("open:" + user);
        if (!known.count(user)) throw ChatError("no-user");
        return ++sessions;
    }
    void push(int session, const string& text) {
        log->push_back("push:" + to_string(session) + ":" + text);
        if (left > 0) {
            left--;
            throw ChatError(trouble == "busy" ? "slow-down" : "line-cut");
        }
    }
    void close(int session) { log->push_back("close:" + to_string(session)); }
};

class SmsNotifier : public Notifier {
    shared_ptr<SmsVendor> vendor;

public:
    explicit SmsNotifier(shared_ptr<SmsVendor> vendor) : vendor(move(vendor)) {}

    string send(const string& to, const string& text) override {
        int code = vendor->submit(text, {"+91" + to});
        if (code > 0) return "sent";
        return code == -1 ? "bad-address" : code == -2 ? "busy" : "failed";
    }
};

class ChatNotifier : public Notifier {
    shared_ptr<ChatVendor> vendor;

    // Closes its session when it goes out of scope, with or without an error.
    struct Session {
        ChatVendor& vendor;
        int id;
        ~Session() { vendor.close(id); }
    };

public:
    explicit ChatNotifier(shared_ptr<ChatVendor> vendor) : vendor(move(vendor)) {}

    string send(const string& to, const string& text) override {
        try {
            Session session{*vendor, vendor->open(to)};
            vendor->push(session.id, text);
            return "sent";
        } catch (const ChatError& error) {
            return error.code == "no-user" ? "bad-address" : error.code == "slow-down" ? "busy" : "failed";
        }
    }
};

class AlertDesk {
    vector<shared_ptr<Notifier>> notifiers;

public:
    void addNotifier(shared_ptr<Notifier> notifier) { notifiers.push_back(move(notifier)); }

    string alert(const string& to, const string& text) {
        string answer = "failed";
        for (auto& notifier : notifiers) {
            answer = notifier->send(to, text);
            if (answer == "sent") break;
        }
        return answer;
    }
};

// ---- The program around your classes. ----
struct LetterBox : Notifier {
    Log log;
    explicit LetterBox(Log log) : log(move(log)) {}
    string send(const string& to, const string& text) override {
        log->push_back("letter:" + to + ":" + text);
        return text.size() <= 10 ? "sent" : "failed";
    }
};

int main() {
    int q;
    cin >> q;
    Log log = make_shared<vector<string>>();
    AlertDesk desk;
    auto sms = make_shared<SmsVendor>(log);
    auto chat = make_shared<ChatVendor>(log);
    while (q--) {
        string name, a, b;
        cin >> name;
        if (name == "new") {
            log->clear();
            desk = AlertDesk();
            sms = make_shared<SmsVendor>(log);
            chat = make_shared<ChatVendor>(log);
        } else if (name == "add") {
            cin >> a;
            if (a == "sms") desk.addNotifier(make_shared<SmsNotifier>(sms));
            else if (a == "chat") desk.addNotifier(make_shared<ChatNotifier>(chat));
            else desk.addNotifier(make_shared<LetterBox>(log));
        } else if (name == "know") {
            cin >> a >> b;
            if (a == "sms") sms->known.insert("+91" + b);
            else chat->known.insert(b);
        } else if (name == "trouble") {
            cin >> a;
            if (a == "sms") cin >> sms->trouble >> sms->left;
            else cin >> chat->trouble >> chat->left;
        } else if (name == "alert") {
            cin >> a >> b;
            cout << desk.alert(a, b) << "\n";
        } else {
            if (log->empty()) cout << "-";
            for (size_t i = 0; i < log->size(); i++) cout << (i ? " " : "") << (*log)[i];
            cout << "\n";
            log->clear();
        }
    }
}
