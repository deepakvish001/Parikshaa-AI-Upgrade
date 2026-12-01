#include <bits/stdc++.h>
using namespace std;

// Wrong: the arrows are kept correctly, but "same" compares the numbers inside the boxes
// (like == on contents) instead of the boxes themselves. Two different boxes holding 7 give YES.
int main() {
    unordered_map<string, int> ref;
    vector<long long> vals;
    auto boxOf = [&](const string& s) { auto it = ref.find(s); return it == ref.end() ? -1 : it->second; };
    string line;
    getline(cin, line);
    int m = stoi(line);
    for (int i = 0; i < m; i++) {
        getline(cin, line);
        istringstream ss(line);
        vector<string> p;
        string w;
        while (ss >> w) p.push_back(w);
        if (p[0] == "print") {
            int b = boxOf(p[1]);
            cout << (b == -1 ? string("null") : to_string(vals[b])) << '\n';
        } else if (p[0] == "same") {
            int x = boxOf(p[1]), y = boxOf(p[2]);
            bool eq;
            if (x == -1 || y == -1) eq = (x == y);
            else eq = (vals[x] == vals[y]);
            cout << (eq ? "YES" : "NO") << '\n';
        } else if (p[0].size() > 4 && p[0].substr(p[0].size() - 4) == ".val") {
            vals[boxOf(p[0].substr(0, p[0].size() - 4))] = stoll(p[2]);
        } else if (p[2] == "new") {
            vals.push_back(stoll(p[3]));
            ref[p[0]] = (int)vals.size() - 1;
        } else if (p[2] == "null") {
            ref[p[0]] = -1;
        } else {
            ref[p[0]] = boxOf(p[2]);
        }
    }
    return 0;
}
