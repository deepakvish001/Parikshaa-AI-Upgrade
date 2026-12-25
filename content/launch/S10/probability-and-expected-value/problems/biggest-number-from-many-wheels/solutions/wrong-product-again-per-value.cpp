#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

int biggestPrize(const vector<vector<int>>& wheels) {
    int n = wheels.size();
    vector<pair<int, int>> events;
    for (int w = 0; w < n; w++)
        for (int x : wheels[w]) events.push_back({x, w});
    sort(events.begin(), events.end());
    int top = events.size();
    vector<long long> inv(top + 1, 1);
    for (int i = 2; i <= top; i++) inv[i] = (M - M / i) * inv[M % i] % M;
    vector<int> seen(n, 0);
    int empty = n;
    long long product = 1, before = 0, answer = 0;
    for (auto [v, w] : events) {
        if (seen[w] == 0) {
            empty--;
            product = product * inv[wheels[w].size()] % M;
        } else {
            product = product * (seen[w] + 1) % M * inv[seen[w]] % M;
        }
        seen[w]++;
        long long chance = empty == 0 ? 1 : 0;
        if (empty == 0)
            for (int i = 0; i < n; i++) chance = chance * seen[i] % M * inv[wheels[i].size()] % M;
        answer = (answer + v * ((chance - before + M) % M)) % M;
        before = chance;
    }
    return (int)answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> wheels(n);
    for (auto& wheel : wheels) {
        int m;
        cin >> m;
        wheel.resize(m);
        for (int& x : wheel) cin >> x;
    }
    cout << biggestPrize(wheels) << '\n';
    return 0;
}
