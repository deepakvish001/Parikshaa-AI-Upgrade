#include <bits/stdc++.h>
using namespace std;

class PasswordChecker {
    int least;

public:
    explicit PasswordChecker(int least) : least(least) {}

    vector<string> problems(const string& password) const {
        vector<string> found;
        if ((int)password.size() < least) found.push_back("short");
        if (password.find_first_of("0123456789") == string::npos) found.push_back("no-digit");
        return found;
    }

    bool isGood(const string& password) const { return problems(password).empty(); }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<PasswordChecker>> pages;
    while (q--) {
        string command, name, word;
        cin >> command >> name >> word;
        if (command == "page") pages[name] = make_shared<PasswordChecker>(stoi(word));
        else if (command == "good") cout << (pages[name]->isGood(word) ? "yes" : "no") << "\n";
        else {
            auto found = pages[name]->problems(word);
            for (size_t i = 0; i < found.size(); i++) cout << (i ? " " : "") << found[i];
            cout << (found.empty() ? "-\n" : "\n");
            found.push_back("seen");
        }
    }
}
