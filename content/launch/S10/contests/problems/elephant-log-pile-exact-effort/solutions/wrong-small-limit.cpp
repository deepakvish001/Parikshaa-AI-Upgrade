#include <bits/stdc++.h>
using namespace std;

// Return the first plan in dictionary order with total effort k, or "-1".
string planPile(int n, long long k) {
    int most = n * (n + 1) / 2;
    if (k < n || k > most) return "-1";
    string plan;
    long long height = 0, left = n, need = k;
    while (left > 0) {
        if (height + 1 + (left - 1) <= need) {  // viz: step
            height++;
            need -= height;
            left--;
            plan += 'L';
        } else {
            height--;
            plan += 'U';
        }
    }
    plan.append(height, 'U');
    return plan;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long k;
        cin >> n >> k;
        cout << planPile(n, k) << '\n';
    }
    return 0;
}
