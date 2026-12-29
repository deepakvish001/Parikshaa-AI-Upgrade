#include <bits/stdc++.h>
using namespace std;

class Person {
    using People = vector<Person*>;
    string label;
    People ahead, behind, blocked; // whom I follow, who follows me, whom I block

    static bool has(const People& list, const Person* p) { return find(list.begin(), list.end(), p) != list.end(); }
    static bool take(People& list, const Person* p) {
        auto it = find(list.begin(), list.end(), p);
        if (it == list.end()) return false;
        list.erase(it);
        return true;
    }
    bool apart(const Person* other) const { return has(blocked, other) || has(other->blocked, this); }

public:
    explicit Person(const string& name) : label(name) {}
    string name() const { return label; }
    bool follow(Person* other) {
        if (other == this || has(ahead, other) || apart(other)) return false;
        ahead.push_back(other);
        other->behind.push_back(this);
        return true;
    }
    bool unfollow(Person* other) { return take(ahead, other) && take(other->behind, this); }
    bool block(Person* other) {
        if (other == this || has(blocked, other)) return false;
        blocked.push_back(other);
        unfollow(other);
        other->unfollow(this);
        return true;
    }
    bool unblock(Person* other) { return take(blocked, other); }
    People following() const { return ahead; }
    People followers() const { return behind; }
    People friends() const {
        People both;
        for (Person* p : ahead) if (has(behind, p)) both.push_back(p);
        return both;
    }
    People suggestions() const {
        map<string, pair<int, Person*>> votes; // by name, so ties are in order
        for (Person* f : friends())
            for (Person* p : f->ahead)
                if (p != this && !has(ahead, p) && !apart(p)) {
                    auto& v = votes[p->label];
                    v.first++;
                    v.second = p;
                }
        vector<pair<int, Person*>> order;
        for (const auto& v : votes) order.push_back(v.second);
        stable_sort(order.begin(), order.end(), [](const auto& a, const auto& b) { return a.first > b.first; });
        People found;
        for (const auto& v : order) found.push_back(v.second);
        return found;
    }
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
