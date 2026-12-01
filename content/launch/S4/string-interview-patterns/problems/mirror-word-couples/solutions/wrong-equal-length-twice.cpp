#include <bits/stdc++.h>
using namespace std;

// Lets the second loop start at m = 0 as well. Then a partner of the SAME length as w is found twice:
// once as "w on the left" and once as "w on the right". ab and ba give 4 couples instead of 2.
bool is_mirror(const string &s, int a, int b) {
    while (a < b) {
        if (s[a] != s[b]) return false;
        a++;
        b--;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    int n = stoi(line);
    vector<string> words(n);
    for (int i = 0; i < n; i++) {
        if (!getline(cin, words[i])) words[i] = "";
        if (!words[i].empty() && words[i].back() == '\r') words[i].pop_back();
    }
    unordered_map<string, long long> count;
    for (const string &w : words) count[w]++;
    long long total = 0;
    for (const string &w : words) {
        int L = w.size();
        string back(w.rbegin(), w.rend());
        for (int k = 0; k <= L; k++) {
            if (is_mirror(w, k, L - 1)) {
                auto it = count.find(back.substr(L - k));
                if (it != count.end()) total += it->second;
            }
        }
        for (int m = 0; m <= L; m++) {
            if (is_mirror(w, 0, m - 1)) {
                auto it = count.find(back.substr(0, L - m));
                if (it != count.end()) total += it->second;
            }
        }
        if (w == back) total -= 2;
    }
    cout << total << '\n';
    return 0;
}
