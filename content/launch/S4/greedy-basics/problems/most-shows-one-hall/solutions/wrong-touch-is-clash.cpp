#include <bits/stdc++.h>
using namespace std;

// Mistake: the right greedy (earliest end first), but it takes a show only when it starts
// strictly after the last chosen one ends (s > lastEnd). The statement says a show that
// starts exactly when the previous one ends does not clash, so touching shows are lost.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> shows(n);
    for (int i = 0; i < n; i++) {
        cin >> shows[i][0] >> shows[i][1];
        shows[i][2] = i + 1;
    }
    sort(shows.begin(), shows.end(), [](const array<int, 3>& a, const array<int, 3>& b) {
        if (a[1] != b[1]) return a[1] < b[1];
        return a[2] < b[2];
    });
    int lastEnd = -1;
    vector<int> chosen;
    for (const auto& sh : shows) {
        if (sh[0] > lastEnd) {
            chosen.push_back(sh[2]);
            lastEnd = sh[1];
        }
    }
    cout << chosen.size() << "\n";
    for (size_t i = 0; i < chosen.size(); i++) cout << (i ? " " : "") << chosen[i];
    cout << "\n";
    return 0;
}
