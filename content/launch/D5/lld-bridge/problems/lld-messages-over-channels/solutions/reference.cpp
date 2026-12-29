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
    static const int PART = 16;
    shared_ptr<Wire> wire;

public:
    explicit SmsChannel(shared_ptr<Wire> wire) : wire(move(wire)) {}
    bool send(const string& to, const string& text) override {
        for (size_t i = 0; i < text.size(); i += PART) wire->put("sms " + to + " [" + text.substr(i, PART) + "]");
        return true;
    }
};

class MailChannel : public Channel {
    shared_ptr<Wire> wire;

public:
    explicit MailChannel(shared_ptr<Wire> wire) : wire(move(wire)) {}
    bool send(const string& to, const string& text) override {
        wire->put("mail " + to + " " + to_string(text.size()) + " [" + text + "]");
        return true;
    }
};

class PlainMessage : public Message {
    shared_ptr<Channel> channel;

public:
    explicit PlainMessage(shared_ptr<Channel> channel) : channel(move(channel)) {}
    bool send(const string& to, const string& text) override { return channel->send(to, text); }
};

class UrgentMessage : public Message {
    shared_ptr<Channel> channel;
    int tries;

public:
    UrgentMessage(shared_ptr<Channel> channel, int tries) : channel(move(channel)), tries(tries) {}
    bool send(const string& to, const string& text) override {
        for (int i = 0; i < tries; i++) {
            if (channel->send(to, "URGENT " + text)) return true;
        }
        return false;
    }
};

class DigestMessage : public Message {
    shared_ptr<Channel> channel;
    int size;
    map<string, vector<string>> texts;

public:
    DigestMessage(shared_ptr<Channel> channel, int size) : channel(move(channel)), size(size) {}
    bool send(const string& to, const string& text) override {
        vector<string>& mine = texts[to];
        mine.push_back(text);
        if ((int)mine.size() < size) return true;
        string all = mine[0];
        for (size_t i = 1; i < mine.size(); i++) all += " / " + mine[i];
        bool sent = channel->send(to, all);
        if (sent) mine.clear();
        return sent;
    }
    int waiting(const string& to) const override {
        auto it = texts.find(to);
        return it == texts.end() ? 0 : (int)it->second.size();
    }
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
