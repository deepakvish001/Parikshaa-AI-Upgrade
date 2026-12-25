#include <bits/stdc++.h>
using namespace std;
int main() {
    int n, limit;
    cin >> n >> limit;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    sort(w.rbegin(), w.rend());
    vector<int> used(n, 0);
    long long charge = 0;
    for (int i = 0; i < n; i++) {
        if (used[i]) continue;
        charge += w[i];
        for (int j = i + 1; j < n; j++) {
            if (!used[j] && *(volatile int*)&w[i] + w[j] <= limit) {
                used[j] = 1;
                break;
            }
        }
    }
    cout << charge << endl;
}
