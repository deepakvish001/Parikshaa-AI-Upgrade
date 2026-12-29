#include <bits/stdc++.h>
using namespace std;

struct Member {
    virtual ~Member() = default;
    virtual string name() const = 0;
    virtual void receive(const string& from, const string& text) = 0;
};

struct Room {
    virtual ~Room() = default;
    virtual bool join(shared_ptr<Member> member) = 0;
    virtual bool leave(const string& name) = 0;
    virtual int broadcast(const string& from, const string& text) = 0;
    virtual bool whisper(const string& from, const string& to, const string& text) = 0;
};

class User : public Member {
public:
    User(const string& name, Room& room) {} // TODO
    string name() const override { return ""; }
    void receive(const string& from, const string& text) override {}
    int say(const string& text) { return 0; }
    bool tell(const string& to, const string& text) { return false; }
    vector<string> inbox() const { return {}; }
};

class ChatRoom : public Room {
public:
    bool join(shared_ptr<Member> member) override { return false; }
    bool leave(const string& name) override { return false; }
    int broadcast(const string& from, const string& text) override { return 0; }
    bool whisper(const string& from, const string& to, const string& text) override { return false; }
};

// ---- The program around your classes. ----
struct TapRoom : Room {
    bool join(shared_ptr<Member> m) override { cout << "tap join " << m->name() << "\n"; return true; }
    bool leave(const string& name) override { cout << "tap leave " << name << "\n"; return true; }
    int broadcast(const string& from, const string& text) override {
        cout << "tap broadcast " << from << " " << text << "\n";
        return 9;
    }

    bool whisper(const string& from, const string& to, const string& text) override {
        cout << "tap whisper " << from << " " << to << " " << text << "\n";
        return true;
    }
};

class Bot : public Member {
    string name_;
    Room& room;

public:
    Bot(const string& name, Room& room) : name_(name), room(room) {}
    string name() const override { return name_; }
    void receive(const string& from, const string& text) override {
        cout << name_ << " hears " << from << " " << text << "\n";
        if (text == "ping") room.whisper(name_, from, "pong");
        else if (text == "bye") room.leave(name_);
    }
};

int main() {
    ChatRoom a, b;
    TapRoom tap;
    map<string, Room*> rooms = {{"a", &a}, {"b", &b}, {"tap", &tap}}, home;
    map<string, shared_ptr<Member>> people;
    map<string, shared_ptr<User>> users;
    int q;
    cin >> q;
    while (q--) {
        string c, name, x, y;
        cin >> c >> name;
        if (c == "user" || c == "bot") {
            cin >> x;
            home[name] = rooms[x];
            if (c == "user") people[name] = users[name] = make_shared<User>(name, *rooms[x]);
            else people[name] = make_shared<Bot>(name, *rooms[x]);
        }
        if (c == "say") {
            cin >> x;
            int reached = users[name]->say(x);
            cout << reached << "\n";
        } else if (c == "inbox") {
            string line;
            for (const auto& m : users[name]->inbox()) line += (line.empty() ? "" : " ") + m;
            cout << (line.empty() ? "-" : line) << "\n";
        } else {
            bool ok;
            if (c == "tell") { cin >> x >> y; ok = users[name]->tell(x, y); }
            else if (c == "leave") ok = home[name]->leave(name);
            else ok = home[name]->join(people[name]);
            cout << (ok ? "yes" : "no") << "\n";
        }
    }
}
