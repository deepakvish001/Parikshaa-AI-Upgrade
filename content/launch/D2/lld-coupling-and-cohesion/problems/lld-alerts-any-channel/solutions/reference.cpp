#include <bits/stdc++.h>
using namespace std;

struct Wire {
    virtual ~Wire() = default;
    virtual void post(const string& to, const string& text) = 0;
};

struct Channel {
    virtual ~Channel() = default;
    virtual bool deliver(int level, const string& text) = 0;
};

class SmsChannel : public Channel {
    Wire& wire;
    string phone;
    int most;

public:
    SmsChannel(Wire& wire, const string& phone, int most) : wire(wire), phone(phone), most(most) {}
    bool deliver(int, const string& text) override {
        wire.post(phone, text.substr(0, most));
        return true;
    }
};

class MailChannel : public Channel {
    Wire& wire;
    string address, tag;

public:
    MailChannel(Wire& wire, const string& address, const string& tag) : wire(wire), address(address), tag(tag) {}
    bool deliver(int, const string& text) override {
        wire.post(address, "[" + tag + "] " + text);
        return true;
    }
};

class PagerChannel : public Channel {
    Wire& wire;
    string number;
    int least;

public:
    PagerChannel(Wire& wire, const string& number, int least) : wire(wire), number(number), least(least) {}
    bool deliver(int level, const string& text) override {
        if (level < least) return false;
        wire.post(number, "L" + to_string(level) + " " + text);
        return true;
    }
};

class AlertRouter {
    vector<pair<string, shared_ptr<Channel>>> channels;

    auto place(const string& name) {
        return find_if(channels.begin(), channels.end(), [&](const auto& c) { return c.first == name; });
    }

public:
    bool attach(const string& name, shared_ptr<Channel> channel) {
        if (place(name) != channels.end()) return false;
        channels.emplace_back(name, move(channel));
        return true;
    }
    bool detach(const string& name) {
        auto at = place(name);
        if (at == channels.end()) return false;
        channels.erase(at);
        return true;
    }
    vector<string> send(int level, const string& text) {
        vector<string> took;
        for (auto& [name, channel] : channels)
            if (channel->deliver(level, text)) took.push_back(name);
        return took;
    }
};

// ---- The program around your classes. ----
struct PrintedWire : Wire {
    void post(const string& to, const string& text) override { cout << to << ": \"" << text << "\"\n"; }
};

class DigestChannel : public Channel {
    Wire& wire;
    string to;
    int size, seen = 0;

public:
    DigestChannel(Wire& wire, const string& to, int size) : wire(wire), to(to), size(size) {}
    bool deliver(int, const string&) override {
        if (++seen % size != 0) return false;
        wire.post(to, to_string(seen) + " alerts");
        return true;
    }
};

int main() {
    int q;
    cin >> q;
    PrintedWire wire;
    AlertRouter router;
    while (q--) {
        string kind, name, to, setting;
        cin >> kind;
        if (kind == "alert") {
            int level;
            string text;
            cin >> level;
            getline(cin >> ws, text);
            vector<string> took = router.send(level, text);
            cout << "took";
            for (const string& t : took) cout << " " << t;
            cout << (took.empty() ? " -\n" : "\n");
            continue;
        }
        cin >> name;
        if (kind == "drop") {
            cout << (router.detach(name) ? "ok" : "unknown") << "\n";
            continue;
        }
        cin >> to >> setting;
        shared_ptr<Channel> channel;
        if (kind == "sms") channel = make_shared<SmsChannel>(wire, to, stoi(setting));
        else if (kind == "mail") channel = make_shared<MailChannel>(wire, to, setting);
        else if (kind == "pager") channel = make_shared<PagerChannel>(wire, to, stoi(setting));
        else channel = make_shared<DigestChannel>(wire, to, stoi(setting));
        cout << (router.attach(name, channel) ? "ok" : "taken") << "\n";
    }
}
