#include <bits/stdc++.h>
using namespace std;

// parent[v], len[v] for v = 2..n and reach[v] for v = 1..n. Return the counts for villages 1..n.
vector<int> bellsHeard(int n, const vector<int>& parent, const vector<int>& len, const vector<long long>& reach) {
    vector<vector<int>> kids(n + 1);
    for (int v = 2; v <= n; v++) kids[parent[v]].push_back(v);
    vector<long long> dist(n + 1, 0);
    vector<int> order{1};
    for (int i = 0; i < (int)order.size(); i++) {
        int v = order[i];
        for (int c : kids[v]) {
            dist[c] = dist[v] + len[c];
            order.push_back(c);
        }
    }
    vector<int> heard(n, 0);
    for (int b = 1; b <= n; b++) {
        if (reach[b] < 0) continue;
        vector<int> todo{b};
        while (!todo.empty()) {
            int v = todo.back();
            todo.pop_back();
            heard[v - 1]++;
            for (int c : kids[v])
                if (dist[c] - dist[b] <= reach[b]) todo.push_back(c);
        }
    }
    return heard;
    vector<long long> far(dist.begin() + 1, dist.end());
    sort(far.begin(), far.end());
    vector<int> tree(n + 1, 0), slot(n + 1, 0), answer(n, 0), st{1};
    int active = 0;
    while (!st.empty()) {
        int v = st.back();
        st.pop_back();
        if (v < 0) {
            active--;
            for (int i = slot[-v]; i <= n; i += i & -i) tree[i]--;
            continue;
        }
        if (reach[v] >= 0) {
            slot[v] = upper_bound(far.begin(), far.end(), dist[v] + reach[v]) - far.begin();
            active++;
            for (int i = slot[v]; i <= n; i += i & -i) tree[i]++;
            st.push_back(-v);
        }
        int shortOnes = 0;
        for (int i = lower_bound(far.begin(), far.end(), dist[v]) - far.begin(); i > 0; i &= i - 1) shortOnes += tree[i];
        answer[v - 1] = active - shortOnes;  // viz: hear
        for (int c : kids[v]) st.push_back(c);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0), len(n + 1, 0);
    vector<long long> reach(n + 1, -1);
    for (int v = 2; v <= n; v++) cin >> parent[v];
    for (int v = 2; v <= n; v++) cin >> len[v];
    for (int v = 1; v <= n; v++) cin >> reach[v];
    for (int a : bellsHeard(n, parent, len, reach)) cout << a << ' ';
    cout << '\n';
}
