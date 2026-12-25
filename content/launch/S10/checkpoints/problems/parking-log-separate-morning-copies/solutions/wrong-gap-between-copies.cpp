#include <bits/stdc++.h>
using namespace std;

int alive(vector<int>& link, int i) {
    while (link[i] != i) {
        link[i] = link[link[i]];
        i = link[i];
    }
    return i;
}
vector<int> separateCopies(const string& s) {
    int n = s.size();
    vector<int> z(n, 0);
    z[0] = n;
    for (int i = 1, left = 0, right = 0; i < n; i++) {
        int m = 0;
        if (i < right) m = min(z[i - left], right - i);
        while (i + m < n && s[m] == s[i + m]) m++;
        z[i] = m;
        if (i + m > right) left = i, right = i + m;
    }
    vector<vector<int>> ending(n + 1);
    for (int i = 0; i < n; i++) ending[z[i]].push_back(i);
    vector<int> link(n + 1);
    for (int i = 0; i <= n; i++) link[i] = i;
    vector<int> answers;
    for (int k = 1; k <= n; k++) {
        for (int i : ending[k - 1]) link[i] = i + 1;
        int copies = 0;
        for (int at = 0; at < n;) {
            copies++;
            at = alive(link, min(n, at + k + 1));  // viz: mark
        }
        answers.push_back(copies);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    for (int x : separateCopies(s)) cout << x << ' ';
    cout << '\n';
    return 0;
}
