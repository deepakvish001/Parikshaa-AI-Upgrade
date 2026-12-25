#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& root, int x) {
    while (root[x] != x) {
        root[x] = root[root[x]];
        x = root[x];
    }
    return x;
}

// a[i], b[i] are the lockers of member i. Return s numbers, or an empty list if impossible.
vector<int> certainLockers(int n, const vector<int>& a, const vector<int>& b) {
    int s = a.size();
    vector<int> root(n + 1), lockers(n + 1, 0), members(n + 1, 0), degree(n + 1, 0);
    for (int v = 0; v <= n; v++) root[v] = v;
    for (int i = 0; i < s; i++) {
        int x = findRoot(root, a[i]), y = findRoot(root, b[i]);
        if (x != y) root[x] = y;
    }
    for (int v = 1; v <= n; v++) lockers[findRoot(root, v)]++;
    for (int i = 0; i < s; i++) members[findRoot(root, a[i])]++;
    for (int v = 1; v <= n; v++)
        if (members[v] > lockers[v]) return {};
    vector<vector<int>> near(n + 1);
    for (int i = 0; i < s; i++) {
        near[a[i]].push_back(i);
        near[b[i]].push_back(i);
        degree[a[i]]++;
        degree[b[i]]++;
    }
    vector<int> answer(s, 0), done(s, 0), queue;
    for (int v = 1; v <= n; v++) {
        int r = findRoot(root, v);
        if (degree[v] == 1 && members[r] == lockers[r]) queue.push_back(v);
    }
    for (size_t head = 0; head < queue.size(); head++) {
        int v = queue[head];
        for (int i : near[v]) {
            if (!done[i]) {
                done[i] = 1;
                answer[i] = v;
                int other = a[i] + b[i] - v;
                degree[other]--;  // viz: take
                if (degree[other] == 1) queue.push_back(other);
                break;
            }
        }
    }
    for (int i = 0; i < s; i++)
        if (!done[i] && a[i] == b[i]) answer[i] = a[i];
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s;
    cin >> n >> s;
    vector<int> a(s), b(s);
    for (int i = 0; i < s; i++) cin >> a[i] >> b[i];
    vector<int> answer = certainLockers(n, a, b);
    if (answer.empty()) {
        cout << -1 << '\n';
    } else {
        for (int i = 0; i < s; i++) cout << answer[i] << (i + 1 < s ? ' ' : '\n');
    }
    return 0;
}
