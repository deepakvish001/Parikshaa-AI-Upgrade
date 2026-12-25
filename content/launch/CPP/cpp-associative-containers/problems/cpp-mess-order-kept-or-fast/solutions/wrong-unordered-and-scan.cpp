#include <iostream>
#include <map>
#include <string>
#include <unordered_map>
using namespace std;

class MessBook {
    unordered_map<string, long long> book;

public:
    void eat(const string& name, int rupees) {
        book[name] += rupees;
    }
    long long dues(const string& name) {
        auto it = book.find(name);
        return it == book.end() ? 0 : it->second;
    }
    bool pay(const string& name) {
        return book.erase(name) == 1;
    }
    string after(const string& word) {
        string best = "none";
        bool found = false;
        for (const auto& p : book)
            if (p.first > word && (!found || p.first < best)) {
                best = p.first;
                found = true;
            }
        return best;
    }
    int people() {
        return (int)book.size();
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    MessBook mess;
    int q;
    cin >> q;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 5) {
            cout << mess.people() << '\n';
            continue;
        }
        string name;
        cin >> name;
        if (kind == 1) {
            int rupees;
            cin >> rupees;
            mess.eat(name, rupees);
        } else if (kind == 2) {
            cout << mess.dues(name) << '\n';
        } else if (kind == 3) {
            cout << (mess.pay(name) ? "yes" : "no") << '\n';
        } else {
            cout << mess.after(name) << '\n';
        }
    }
    return 0;
}
