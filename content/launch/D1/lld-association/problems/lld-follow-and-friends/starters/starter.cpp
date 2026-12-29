#include <bits/stdc++.h>
using namespace std;

class Person {
public:
    explicit Person(const string& name) {} // TODO
    string name() const { return ""; }
    bool follow(Person* other) { return false; }
    bool unfollow(Person* other) { return false; }
    bool block(Person* other) { return false; }
    bool unblock(Person* other) { return false; }
    vector<Person*> following() const { return {}; }
    vector<Person*> followers() const { return {}; }
    vector<Person*> friends() const { return {}; }
    vector<Person*> suggestions() const { return {}; }
};

// ---- The program around your class. ----
int main() {
    map<string, Person> people;
    auto person = [&](const string& name) { return &people.try_emplace(name, name).first->second; };
    int q;
    cin >> q;
    while (q--) {
        string what, x;
        cin >> what >> x;
        Person* a = person(x);
        if (what == "follow" || what == "unfollow" || what == "block" || what == "unblock") {
            cin >> x;
            Person* b = person(x);
            bool done = what == "follow" ? a->follow(b) : what == "unfollow" ? a->unfollow(b)
                      : what == "block" ? a->block(b) : a->unblock(b);
            cout << (done ? "yes" : "no") << "\n";
            continue;
        }
        auto list = what == "following" ? a->following() : what == "followers" ? a->followers()
                  : what == "friends" ? a->friends() : a->suggestions();
        if (list.empty()) cout << "-";
        for (size_t i = 0; i < list.size(); i++) cout << (i ? " " : "") << list[i]->name();
        cout << "\n";
    }
}
