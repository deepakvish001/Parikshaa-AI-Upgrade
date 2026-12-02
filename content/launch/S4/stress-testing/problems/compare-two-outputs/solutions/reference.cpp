#include <bits/stdc++.h>
using namespace std;

// Only spaces at the END of a line are ignored. Leading and inner spaces count.
string clean(string s) {
    while (!s.empty() && s.back() == ' ') s.pop_back();
    return s;
}

string show(bool has, const string& s) { return has ? "[" + s + "]" : "missing"; }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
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
        int rows = max(a, b);  // viz: test
        for (int j = 0; j < rows; j++) {
            bool hx = j < a, hy = j < b;  // false: this output has no line j + 1
            string x = hx ? clean(brute[j]) : "", y = hy ? clean(fast[j]) : "";
            if (hx != hy || x != y) {  // viz: line
                cout << "DIFF test " << t << " line " << j + 1 << "\n";
                cout << "brute: " << show(hx, x) << "\n" << "fast: " << show(hy, y) << "\n";
                return 0;
            }
        }
    }
    cout << "ALL MATCH\n";
    return 0;
}
