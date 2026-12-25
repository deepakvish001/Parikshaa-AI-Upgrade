#include <cctype>
#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class Channel {
protected:
    string name;

public:
    Channel(const string& name) : name(name) {}
    virtual ~Channel() = default;
    virtual bool send(const string& msg, string& line) = 0;
};

class Sms : public Channel {
public:
    using Channel::Channel;
    bool send(const string& msg, string& line) override {
        line = "SMS " + name + ": " + (msg.size() < 12 ? msg : msg.substr(0, 11));
        return true;
    }
};

class App : public Channel {
    int seen = 0;

public:
    using Channel::Channel;
    bool send(const string& msg, string& line) override {
        seen++;
        line = "APP " + name + " #" + to_string(seen) + ": " + msg;
        return true;
    }
};

class Speaker : public Channel {
public:
    using Channel::Channel;
    bool send(const string& msg, string& line) override {
        if (msg.empty() || msg[0] != '!') return false;
        line = "SPEAKER " + name + ": ";
        for (size_t i = 1; i < msg.size(); i++) line += static_cast<char>(toupper(static_cast<unsigned char>(msg[i])));
        return true;
    }
};

unique_ptr<Channel> makeChannel(const string& kind, const string& name) {
    if (kind == "sms") return make_unique<Sms>(name);
    if (kind == "app") return make_unique<App>(name);
    return make_unique<Speaker>(name);
}

int main() {
    int q;
    cin >> q;
    vector<unique_ptr<Channel>> channels;
    while (q--) {
        string op;
        cin >> op;
        if (op == "add") {
            string kind, name;
            cin >> kind >> name;
            auto c = makeChannel(kind, name);
            if (c) channels.push_back(move(c));
        } else {
            string msg;
            cin >> msg;
            int sent = 0;
            for (auto& c : channels) {
                string line;
                if (c->send(msg, line)) {
                    cout << line << '\n';
                    sent++;
                }
            }
            cout << "sent " << sent << '\n';
        }
    }
    return 0;
}
