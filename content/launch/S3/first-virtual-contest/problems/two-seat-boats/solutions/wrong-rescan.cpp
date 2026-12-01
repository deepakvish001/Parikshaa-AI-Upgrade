#include <bits/stdc++.h>
using namespace std;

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
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        sort(a.begin(), a.end());
        // Right idea, slow search: for the strongest free rower, look at every other
        // free rower and keep the weakest 1 who still reaches s. Every search walks the
        // whole list again: about n * n / 2 steps, 2 * 10^10 for n = 2 * 10^5.
        vector<char> used(n, 0);
        long long boats = 0;
        for (int i = n - 1; i >= 0; i--) {
            if (used[i]) continue;
            int best = -1;
            for (int j = 0; j < i; j++)
                if (!used[j] && a[j] + a[i] >= s && (best == -1 || a[j] < a[best])) best = j;
            if (best != -1) {
                used[i] = used[best] = 1;
                boats++;
            }
        }
        out += to_string(boats) + "\n";
    }
    cout << out;
    return 0;
}
