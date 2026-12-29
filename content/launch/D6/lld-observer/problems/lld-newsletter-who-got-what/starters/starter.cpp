#include <bits/stdc++.h>
using namespace std;

struct Subscriber {
    virtual ~Subscriber() = default;
    virtual void receive(const string& issue) = 0;
};

// The program keeps every subscriber alive, so plain pointers are safe here.
class Inbox : public Subscriber {
public:
    void receive(const string& issue) override {} // TODO
    vector<string> received() const { return {}; }
};

class Newsletter {
public:
    bool join(Subscriber* subscriber) { return false; }
    bool leave(Subscriber* subscriber) { return false; }
    int publish(const string& issue) { return 0; }
};

// ---- The program around your classes. ----
class Bell : public Subscriber {
    string name;
    vector<string>& rung;

public:
    Bell(string name, vector<string>& rung) : name(move(name)), rung(rung) {}
    void receive(const string&) override { rung.push_back(name); }
};

int main() {
    int q;
    cin >> q;
    Newsletter paper;
    map<string, unique_ptr<Subscriber>> people;
    vector<string> rung;
    while (q--) {
        string command, word;
        cin >> command >> word;
        if (command == "inbox") people[word] = make_unique<Inbox>();
        else if (command == "bell") people[word] = make_unique<Bell>(word, rung);
        else if (command == "join") cout << (paper.join(people[word].get()) ? "yes\n" : "no\n");
        else if (command == "leave") cout << (paper.leave(people[word].get()) ? "yes\n" : "no\n");
        else if (command == "publish") {
            rung.clear();
            cout << paper.publish(word);
            for (const auto& name : rung) cout << " " << name;
            cout << "\n";
        } else {
            auto issues = dynamic_cast<Inbox*>(people[word].get())->received();
            if (issues.empty()) cout << "-";
            for (size_t i = 0; i < issues.size(); i++) cout << (i ? " " : "") << issues[i];
            cout << "\n";
        }
    }
}
