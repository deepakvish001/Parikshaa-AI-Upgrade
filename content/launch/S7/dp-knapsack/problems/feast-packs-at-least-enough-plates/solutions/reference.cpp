#include <bits/stdc++.h>
using namespace std;

pair<int, int> cheapestFeast(int n, int P, const vector<int>& plates, const vector<int>& cost) {
    int top = P + *max_element(plates.begin(), plates.end());
    const int INF = 1000000000;
    vector<int> low(top + 1, INF);
    low[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int total = top; total >= plates[i]; total--)
            if (low[total - plates[i]] + cost[i] < low[total]) low[total] = low[total - plates[i]] + cost[i];
        int seen = low[P];  // viz: pack
        (void)seen;
    }
    int money = INF, got = -1;
    for (int total = P; total <= top; total++)
        if (low[total] < INF && low[total] <= money) money = low[total], got = total;
    if (got < 0) return {-1, -1};
    return {money, got};
}

int main() {
    int n, P;
    cin >> n >> P;
    vector<int> plates(n), cost(n);
    for (int i = 0; i < n; i++) cin >> plates[i] >> cost[i];
    auto [money, got] = cheapestFeast(n, P, plates, cost);
    cout << money << ' ' << got << '\n';
    return 0;
}
