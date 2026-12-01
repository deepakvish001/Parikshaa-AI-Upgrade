#include <bits/stdc++.h>
using namespace std;

// Tries every ordered pair (i, j), i != j, and checks the glued word with 2 pointers.
// Correct, but n (n - 1) is about 4 * 10^10 pairs for n = 2 * 10^5.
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
    long long total = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i == j) continue;
            const string &a = words[i], &b = words[j];
            int len = a.size() + b.size();
            bool ok = true;
            for (int x = 0, y = len - 1; x < y; x++, y--) {
                char cx = x < (int)a.size() ? a[x] : b[x - a.size()];
                char cy = y < (int)a.size() ? a[y] : b[y - a.size()];
                if (cx != cy) {
                    ok = false;
                    break;
                }
            }
            if (ok) total++;
        }
    }
    cout << total << '\n';
    return 0;
}
