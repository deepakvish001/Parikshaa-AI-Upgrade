#include <bits/stdc++.h>
using namespace std;

// Two indices, one per log. Always write the earlier line; on equal times the first log goes first.
vector<string> mergeLogs(const vector<string>& a, const vector<string>& b) {
    vector<string> merged;
    size_t i = 0, j = 0;
    while (i < a.size() && j < b.size()) {
        string ta = a[i].substr(0, 5);  // substr(start, length)
        string tb = b[j].substr(0, 5);
        if (ta <= tb) {
            merged.push_back(a[i]);  // viz: take-a
            i++;
        } else {
            merged.push_back(b[j]);  // viz: take-b
            j++;
        }
    }
    while (i < a.size()) {
        merged.push_back(a[i]);  // viz: rest-a
        i++;
    }
    while (j < b.size()) {
        merged.push_back(b[j]);  // viz: rest-b
        j++;
    }
    return merged;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    string rest;
    getline(cin, rest);  // eat the end of the first line
    vector<string> a(n), b(m);
    for (int k = 0; k < n; k++) getline(cin, a[k]);
    for (int k = 0; k < m; k++) getline(cin, b[k]);
    string out;
    for (const string& s : mergeLogs(a, b)) {
        out += s;
        out += '\n';
    }
    cout << out;
    return 0;
}
