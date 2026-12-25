#include <bits/stdc++.h>
using namespace std;

// boats[i] = {t, d, p}. Return the smallest total.
long long leastLoss(vector<array<long long, 3>> boats) {
    sort(boats.begin(), boats.end(), [](const array<long long, 3>& a, const array<long long, 3>& b) {
        return a[0] * b[1] < b[0] * a[1];
    });
    const long long big = 1000000000000000000LL;
    int total = 0;
    for (auto& boat : boats) total += boat[0];
    vector<long long> best(total + 1, big);
    best[0] = 0;
    int reach = 0;
    for (auto& [t, d, p] : boats) {
        reach += t;
        for (int used = reach; used >= 0; used--) {
            long long away = best[used] + p;
            long long keep = used >= t ? best[used - t] + d * used : big;
            best[used] = min(away, keep);
        }
        // viz: boat
    }
    int answer = *min_element(best.begin(), best.end());
    return answer;
}

int main() {
    int n;
    cin >> n;
    vector<array<long long, 3>> boats(n);
    for (auto& boat : boats) cin >> boat[0] >> boat[1] >> boat[2];
    cout << leastLoss(boats) << '\n';
    return 0;
}
