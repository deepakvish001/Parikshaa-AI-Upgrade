#include <bits/stdc++.h>
using namespace std;

// Reads "catches up" as "gets ahead": it waits for diya > aarav. On a day when the 2
// boxes hold exactly the same money, Diya has already caught up, but this code goes on.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long s;
        cin >> n >> s;
        vector<long long> a(n), b(n);
        for (auto &x : a) cin >> x;
        for (auto &x : b) cin >> x;
        long long diya = 0, aarav = s;
        int day = -1;
        for (int i = 0; i < n; i++) {
            diya += a[i];
            aarav += b[i];
            if (diya > aarav) {
                day = i + 1;
                break;
            }
        }
        out += to_string(day) + "\n";
    }
    cout << out;
    return 0;
}
