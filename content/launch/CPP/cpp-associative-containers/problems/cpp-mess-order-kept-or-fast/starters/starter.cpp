#include <iostream>
#include <map>
#include <string>
#include <unordered_map>
using namespace std;

// Write the class MessBook here with eat, dues, pay, after and people.
class MessBook {
public:
    void eat(const string& name, int rupees) {}
    long long dues(const string& name) { return 0; }
    bool pay(const string& name) { return false; }
    string after(const string& word) { return "none"; }
    int people() { return 0; }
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
