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

class OldRouter {
    Wire& wire;
    string phone, address, mailTag, pager;
    int smsMost = 0, pagerLeast = 0;
public:
    explicit OldRouter(Wire& wire) : wire(wire) {}
    void setSms(const string& to, int most) { phone = to; smsMost = most; }
    void setMail(const string& to, const string& tag) { address = to; mailTag = tag; }
    void setPager(const string& to, int least) { pager = to; pagerLeast = least; }
    vector<string> send(int level, const string& text) {
        vector<string> took;
        if (!phone.empty()) {
            wire.post(phone, text.substr(0, smsMost));
            took.push_back("sms");
        }
        if (!address.empty()) {
            wire.post(address, "[" + mailTag + "] " + text);
            took.push_back("mail");
        }
        if (!pager.empty() && level >= pagerLeast) {
            wire.post(pager, "L" + to_string(level) + " " + text);
            took.push_back("pager");
        }
        return took;
    }
};

// TODO: let every channel carry its own settings; then OldRouter can go
class SmsChannel : public Channel {
public:
    SmsChannel(Wire& wire, const string& phone, int most) {}
    bool deliver(int level, const string& text) override { return false; }
};

class MailChannel : public Channel {
public:
    MailChannel(Wire& wire, const string& address, const string& tag) {}
    bool deliver(int level, const string& text) override { return false; }
};

class PagerChannel : public Channel {
public:
    PagerChannel(Wire& wire, const string& number, int least) {}
    bool deliver(int level, const string& text) override { return false; }
};

class AlertRouter {
public:
    bool attach(const string& name, shared_ptr<Channel> channel) { return false; }
    bool detach(const string& name) { return false; }
    vector<string> send(int level, const string& text) { return {}; }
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
