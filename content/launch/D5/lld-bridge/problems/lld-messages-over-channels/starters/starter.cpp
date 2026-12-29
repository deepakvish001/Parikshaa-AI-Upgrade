#include <bits/stdc++.h>
using namespace std;

struct Wire {
    virtual ~Wire() = default;
    virtual void put(const string& line) = 0;
};

struct Channel {
    virtual ~Channel() = default;
    virtual bool send(const string& to, const string& text) = 0;
};

struct Message {
    virtual ~Message() = default;
    virtual bool send(const string& to, const string& text) = 0;
    virtual int waiting(const string& to) const { return 0; }
};

class SmsChannel : public Channel {
public:
    explicit SmsChannel(shared_ptr<Wire> wire) {} // TODO
    bool send(const string& to, const string& text) override { return false; }
};

class MailChannel : public Channel {
public:
    explicit MailChannel(shared_ptr<Wire> wire) {}
    bool send(const string& to, const string& text) override { return false; }
};

class PlainMessage : public Message {
public:
    explicit PlainMessage(shared_ptr<Channel> channel) {}
    bool send(const string& to, const string& text) override { return false; }
};

class UrgentMessage : public Message {
public:
    UrgentMessage(shared_ptr<Channel> channel, int tries) {}
    bool send(const string& to, const string& text) override { return false; }
};

class DigestMessage : public Message {
public:
    DigestMessage(shared_ptr<Channel> channel, int size) {}
    bool send(const string& to, const string& text) override { return false; }
    int waiting(const string& to) const override { return 0; }
};

// ---- The program around your classes. ----
struct ScreenWire : Wire {
    void put(const string& line) override { cout << line << "\n"; }
};

class RadioChannel : public Channel {
    shared_ptr<Wire> wire;
    int calls = 0;

public:
    explicit RadioChannel(shared_ptr<Wire> wire) : wire(move(wire)) {}
    bool send(const string& to, const string& text) override {
        bool good = ++calls % 3 != 0;
        wire->put(good ? "radio " + to + " [" + text + "]" : "radio lost " + to);
        return good;
    }
};

int main() {
    int q;
    cin >> q;
    shared_ptr<Wire> wire = make_shared<ScreenWire>();
    map<string, shared_ptr<Channel>> channels;
    map<string, shared_ptr<Message>> messages;
    while (q--) {
        string name, key, a, text;
        int n;
        cin >> name >> key >> a;
        if (name == "channel") {
            if (a == "sms") channels[key] = make_shared<SmsChannel>(wire);
            else if (a == "mail") channels[key] = make_shared<MailChannel>(wire);
            else channels[key] = make_shared<RadioChannel>(wire);
        }
        else if (name == "plain") messages[key] = make_shared<PlainMessage>(channels[a]);
        else if (name == "urgent") { cin >> n; messages[key] = make_shared<UrgentMessage>(channels[a], n); }
        else if (name == "digest") { cin >> n; messages[key] = make_shared<DigestMessage>(channels[a], n); }
        else if (name == "send") {
            getline(cin >> ws, text);
            bool sent = messages[key]->send(a, text);
            cout << (sent ? "yes" : "no") << "\n";
        }
        else cout << messages[key]->waiting(a) << "\n";
    }
}
