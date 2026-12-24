#include <bits/stdc++.h>
using namespace std;

static int findBoss(vector<int>& boss, int x) {
    while (boss[x] != x) {
        boss[x] = boss[boss[x]];
        x = boss[x];
    }
    return x;
}

// routes holds {t, u, v}, queries holds {x, need}, branches from 1. Return one day per query.
vector<int> firstDays(const vector<int>& books, vector<array<int, 3>>& routes,
                      const vector<pair<int, long long>>& queries) {
    int n = books.size();
    vector<int> boss(n + 1), answer(queries.size(), -1);
    vector<int> total(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        boss[i] = i;
        total[i] = books[i - 1];
    }
    using Item = pair<long long, int>;
    vector<priority_queue<Item, vector<Item>, greater<Item>>> waiting(n + 1);
    for (size_t i = 0; i < queries.size(); i++) {
        auto [x, need] = queries[i];
        if (need <= total[x]) answer[i] = 0;
        else waiting[x].push({need, (int)i});
    }
    sort(routes.begin(), routes.end());
    for (auto& [day, u, v] : routes) {
        int a = findBoss(boss, u), b = findBoss(boss, v);
        if (a == b) continue;
        if (waiting[a].size() < waiting[b].size()) swap(a, b);
        boss[b] = a;
        total[a] += total[b];  // viz: join
        while (!waiting[b].empty()) {
            waiting[a].push(waiting[b].top());
            waiting[b].pop();
        }
        while (!waiting[a].empty() && waiting[a].top().first <= (long long)total[a]) {
            answer[waiting[a].top().second] = day;  // viz: give
            waiting[a].pop();
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> books(n);
    for (int& b : books) cin >> b;
    vector<array<int, 3>> routes(m);
    for (auto& route : routes) cin >> route[1] >> route[2] >> route[0];
    vector<pair<int, long long>> queries(q);
    for (auto& [x, need] : queries) cin >> x >> need;
    for (int day : firstDays(books, routes, queries)) cout << day << ' ';
    cout << '\n';
    return 0;
}
