#include <bits/stdc++.h>
using namespace std;

// to[i] for i = 1..n. Return the answer for every k in ks.
vector<int> liveTransformers(int n, const vector<int>& to, const vector<long long>& ks) {
    vector<int> waiting(n + 1, 0), height(n + 1, 0), order;
    for (int i = 1; i <= n; i++) waiting[to[i]]++;
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order.push_back(i);
    for (size_t head = 0; head < order.size(); head++) {
        int v = order[head], w = to[v];
        height[w] = max(height[w], height[v] + 1);  // viz: peel
        if (--waiting[w] == 0) order.push_back(w);
    }
    vector<int> atLeast(n + 2, 0);
    for (int v : order) atLeast[height[v]]++;
    for (int h = n; h >= 0; h--) atLeast[h] += atLeast[h + 1];
    int loops = n - (int)order.size();
    vector<int> answer;
    for (long long k : ks) answer.push_back(loops + (k <= n ? atLeast[k + 1] : 0));
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> to(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> to[i];
    vector<long long> ks(q);
    for (auto& k : ks) cin >> k;
    for (int x : liveTransformers(n, to, ks)) cout << x << '\n';
    return 0;
}
