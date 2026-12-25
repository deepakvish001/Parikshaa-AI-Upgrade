#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<long long> price(k + 1), rock(n + 1, 0);
    for (int i = 1; i <= k; i++) cin >> price[i];
    for (int i = 1; i < n; i++) cin >> rock[i];
    vector<vector<long long>> cost(k + 1);
    for (int size = 1; size <= k; size++) cost[size].assign(n / size + 1, 0);
    long long answer = LLONG_MAX;
    for (int rest = 1; rest <= n; rest++) {
        for (int size = 1; size <= min(k, rest); size++) {
            if (rest % size) continue;
            long long low = rest == size ? 0 : LLONG_MAX;
            int below = rest - size;
            for (int longer = size; longer <= min(k, below); longer += size)
                if (below % longer == 0) low = min(low, cost[longer][below / longer] + rock[n - below]);
            cost[size][rest / size] = price[size] + low;
            if (rest == n) answer = min(answer, cost[size][rest / size]);
        }
    }
    cout << answer << '\n';
}
