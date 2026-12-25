#include <iostream>
#include <string>
using namespace std;

// Write fixAddress here.
string fixAddress(string s, const string& from, const string& to) {
    size_t p = s.find(from);
    while (p != string::npos) {
        s.replace(p, from.size(), to);
        p = s.find(from, p + to.size());
    }
    return s;
}

// Write pinOf here.
int pinOf(const string& s) {
    return stoi(s.substr(s.rfind('-') + 1));
}

// Write cityOrder here.
string cityOrder(const string& s, const string& home) {
    int c = s.substr(0, s.find(',')).compare(home);
    if (c < 0) return "BEFORE";
    if (c > 0) return "AFTER";
    return "SAME";
}

int main() {
    string home, from, to, line;
    getline(cin, home);
    getline(cin, from);
    getline(cin, to);
    getline(cin, line);
    int n = stoi(line);
    for (int i = 0; i < n; i++) {
        getline(cin, line);
        string fixed = fixAddress(line, from, to);
        cout << fixed << '|' << pinOf(fixed) << '|' << cityOrder(fixed, home) << '\n';
    }
    return 0;
}
