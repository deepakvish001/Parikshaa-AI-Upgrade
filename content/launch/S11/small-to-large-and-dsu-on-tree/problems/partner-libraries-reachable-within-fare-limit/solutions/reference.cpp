#include <bits/stdc++.h>
using namespace std;

struct Link { int u, v, w; };
static int findRoot(vector<int>& root, int x) {
    while (root[x] != x) { root[x] = root[root[x]]; x = root[x]; }
    return x;
}
// links: m entries (u, v, w) as three arrays; subject and language are 1-indexed.
vector<long long> partnerPairs(int n, int m, int q, const vector<int>& subject, const vector<int>& language,
                               const vector<int>& from, const vector<int>& to, const vector<int>& fare,
                               const vector<int>& limit) {
    long long side = n + 1;
    vector<int> root(n + 1), size(n + 1, 1);
    vector<vector<int>> members(n + 1);
    unordered_map<long long, int> cnt;
    cnt.reserve(1 << 20);
    for (int x = 1; x <= n; x++) {
        root[x] = x;
        members[x] = {x};
        long long base = x * side * side;
        cnt[base + subject[x] * side]++;
        cnt[base + language[x]]++;
        cnt[base + subject[x] * side + language[x]]++;
    }
    vector<Link> links(m);
    for (int j = 0; j < m; j++) links[j] = {from[j], to[j], fare[j]};
    sort(links.begin(), links.end(), [](const Link& a, const Link& b) { return a.w < b.w; });
    vector<int> order(q);
    for (int i = 0; i < q; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) { return limit[a] < limit[b]; });
    auto seen = [&](long long key) {
        auto it = cnt.find(key);
        return it == cnt.end() ? 0 : it->second;
    };
    vector<long long> answer(q);
    long long total = 0;
    int used = 0;
    for (int j : order) {
        while (used < m && links[used].w <= limit[j]) {
            int a = findRoot(root, links[used].u), b = findRoot(root, links[used].v);
            used++;
            if (a == b) continue;
            if (size[a] < size[b]) swap(a, b);
            long long base = a * side * side;
            for (int x : members[b])
                total += seen(base + subject[x] * side) + seen(base + language[x]) - seen(base + subject[x] * side + language[x]);  // viz: meet
            for (int x : members[b]) {
                cnt[base + subject[x] * side]++;
                cnt[base + language[x]]++;
                cnt[base + subject[x] * side + language[x]]++;
                members[a].push_back(x);
            }
            root[b] = a;
            size[a] += size[b];
        }
        answer[j] = total;  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> subject(n + 1), language(n + 1), from(m), to(m), fare(m), limit(q);
    for (int i = 1; i <= n; i++) cin >> subject[i];
    for (int i = 1; i <= n; i++) cin >> language[i];
    for (int j = 0; j < m; j++) cin >> from[j] >> to[j] >> fare[j];
    for (int i = 0; i < q; i++) cin >> limit[i];
    vector<long long> answer = partnerPairs(n, m, q, subject, language, from, to, fare, limit);
    for (int i = 0; i < q; i++) cout << answer[i] << (i + 1 < q ? ' ' : '\n');
    return 0;
}
