#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> crystal(n + 1), sale(n + 1), last(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> crystal[i];
    for (int i = 1; i <= n; i++) cin >> sale[i];
    vector<long long> best(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long most = -1;
        int number = 0, pick = 0;
        for (int cut = i - 1; cut >= 0 && i - cut <= 3000; cut--) {
            number |= crystal[cut + 1];
            if (last[cut] <= number && best[cut] > most) most = best[cut], pick = number;
        }
        best[i] = max(most, 0LL) + sale[i];
        last[i] = pick;
    }
    cout << best[n] << '\n';
}
