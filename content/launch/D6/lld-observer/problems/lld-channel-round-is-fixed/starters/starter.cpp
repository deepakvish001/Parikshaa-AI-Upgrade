#include <bits/stdc++.h>
using namespace std;

struct Listener {
    virtual ~Listener() = default;
    virtual void hear(const string& message) = 0;
};

// The program keeps every listener alive, so plain pointers are safe here.
class Channel {
public:
    bool join(Listener* listener) { return false; } // TODO
    bool leave(Listener* listener) { return false; }
    int size() const { return 0; }
    void say(const string& message) {}
};

class OnceListener : public Listener {
public:
    OnceListener(Channel& channel, Listener* inner) {}
    void hear(const string& message) override {}
};

// ---- The program around your classes. ----
using People = map<string, unique_ptr<Listener>>;

class Actor : public Listener {
    string name;
    Channel& channel;
    People& people;
    vector<string>& log;
    map<string, vector<pair<string, string>>> acts;

public:
    Actor(string name, Channel& channel, People& people, vector<string>& log)
        : name(move(name)), channel(channel), people(people), log(log) {}
    void act(const string& message, const string& verb, const string& word) { acts[message].push_back({verb, word}); }
    void hear(const string& message) override {
        log.push_back(name + ":" + message);
        auto mine = move(acts[message]);
        acts.erase(message);
        for (const auto& [verb, word] : mine) {
            if (verb == "say") channel.say(word);
            else if (verb == "join") channel.join(people[word].get());
            else channel.leave(people[word].get());
        }
    }
};

int main() {
    int q;
    cin >> q;
    Channel channel;
    People people;
    vector<string> log;
    while (q--) {
        string command, word, a, b, c;
        cin >> command;
        if (command == "size") { cout << channel.size() << "\n"; continue; }
        cin >> word;
        if (command == "actor") people[word] = make_unique<Actor>(word, channel, people, log);
        else if (command == "once") { cin >> a; people[word] = make_unique<OnceListener>(channel, people[a].get()); }
        else if (command == "act") { cin >> a >> b >> c; dynamic_cast<Actor*>(people[word].get())->act(a, b, c); }
        else if (command == "join") cout << (channel.join(people[word].get()) ? "yes\n" : "no\n");
        else if (command == "leave") cout << (channel.leave(people[word].get()) ? "yes\n" : "no\n");
        else {
            log.clear();
            channel.say(word);
            if (log.empty()) cout << "-";
            for (size_t i = 0; i < log.size(); i++) cout << (i ? " " : "") << log[i];
            cout << "\n";
        }
    }
}
