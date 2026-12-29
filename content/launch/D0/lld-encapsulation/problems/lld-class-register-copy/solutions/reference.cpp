#include <bits/stdc++.h>
using namespace std;

class ClassRegister {
    vector<string> list;

public:
    bool add(const string& name) {
        if (rollNumber(name) > 0) return false;
        list.push_back(name);
        return true;
    }
    bool remove(const string& name) {
        int roll = rollNumber(name);
        if (roll == 0) return false;
        list.erase(list.begin() + roll - 1);
        return true;
    }
    int rollNumber(const string& name) const {
        auto it = std::find(list.begin(), list.end(), name);
        return it == list.end() ? 0 : int(it - list.begin()) + 1;
    }
    vector<string> names() const { return list; }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    ClassRegister reg;
    vector<string> mine;
    while (q--) {
        string name, who;
        cin >> name;
        if (name == "new") reg = ClassRegister();
        else if (name == "add") { cin >> who; cout << (reg.add(who) ? "yes" : "no") << "\n"; }
        else if (name == "remove") { cin >> who; cout << (reg.remove(who) ? "yes" : "no") << "\n"; }
        else if (name == "roll") { cin >> who; cout << reg.rollNumber(who) << "\n"; }
        else if (name == "write") { cin >> who; mine.push_back(who); }
        else if (name == "cut") { if (!mine.empty()) mine.erase(mine.begin()); }
        else {
            if (name == "names") mine = reg.names();
            if (mine.empty()) cout << "-";
            for (size_t i = 0; i < mine.size(); i++) cout << (i ? " " : "") << mine[i];
            cout << "\n";
        }
    }
}
