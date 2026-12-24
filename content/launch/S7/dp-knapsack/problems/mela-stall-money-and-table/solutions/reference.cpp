#include <bits/stdc++.h>
using namespace std;

int bestStock(int n, int M, int S, const vector<int>& cost, const vector<int>& area, const vector<int>& gain) {
    vector<vector<int>> best(M + 1, vector<int>(S + 1, 0));
    for (int i = 0; i < n; i++) {
        for (int money = M; money >= cost[i]; money--) {
            for (int room = S; room >= area[i]; room--) {
                int with = best[money - cost[i]][room - area[i]] + gain[i];
                if (with > best[money][room]) best[money][room] = with;
            }
        }
        int now = best[M][S];  // viz: lot
        (void)now;
    }
    return best[M][S];
}

int main() {
    int n, M, S;
    cin >> n >> M >> S;
    vector<int> cost(n), area(n), gain(n);
    for (int i = 0; i < n; i++) cin >> cost[i] >> area[i] >> gain[i];
    cout << bestStock(n, M, S, cost, area, gain) << '\n';
    return 0;
}
