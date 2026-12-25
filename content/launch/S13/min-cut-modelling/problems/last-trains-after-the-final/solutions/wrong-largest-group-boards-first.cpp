#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<long long> seats(m + 1);
    for (int j = 1; j <= m; j++) cin >> seats[j];
    vector<vector<pair<long long, long long>>> here(m + 1);
    for (int i = 0; i < n; i++) {
        long long a, d, w;
        cin >> a >> d >> w;
        here[a].push_back({d, w});
    }
    priority_queue<pair<long long, long long>> waiting;
    long long total = 0;
    for (int j = 1; j <= m; j++) {
        for (auto& g : here[j]) waiting.push(g);
        vector<pair<long long, long long>> back;
        long long room = seats[j];
        while (room > 0 && !waiting.empty()) {
            auto [d, w] = waiting.top();
            waiting.pop();
            long long go = min({room, d, w});
            room -= go;
            total += go;
            if (d > go) back.push_back({d - go, w});
        }
        for (auto& g : back) waiting.push(g);
    }
    cout << total << '\n';
}
