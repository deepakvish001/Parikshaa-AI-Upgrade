#include <bits/stdc++.h>
using namespace std;

// Tempting: "a line that is not there is just an empty line". It compares a missing line as
// "", so when the fast program prints 1 extra empty line (or a line of spaces), it says the
// outputs match, although 1 output has more lines than the other.
string clean(string s) {
    while (!s.empty() && s.back() == ' ') s.pop_back();
    return s;
}

int main() {
    string line;
    getline(cin, line);
    int tests = stoi(line);
    for (int t = 1; t <= tests; t++) {
        getline(cin, line);
        int a = stoi(line);
        vector<string> brute(a);
        for (auto& s : brute) getline(cin, s);
        getline(cin, line);
        int b = stoi(line);
        vector<string> fast(b);
        for (auto& s : fast) getline(cin, s);
        for (int j = 0; j < max(a, b); j++) {
            string x = j < a ? clean(brute[j]) : "";
            string y = j < b ? clean(fast[j]) : "";
            if (x != y) {
                cout << "DIFF test " << t << " line " << j + 1 << "\n";
                cout << "brute: " << (j < a ? "[" + x + "]" : string("missing")) << "\n";
                cout << "fast: " << (j < b ? "[" + y + "]" : string("missing")) << "\n";
                return 0;
            }
        }
    }
    cout << "ALL MATCH\n";
    return 0;
}
