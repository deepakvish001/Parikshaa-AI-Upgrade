#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& root, int x) {
    while (root[x] != x) {
        root[x] = root[root[x]];
        x = root[x];
    }
    return x;
}

// link i goes from from[i] to to[i]. Return the position of the link to remove.
int extraLink(int n, const vector<int>& from, const vector<int>& to) {
    vector<int> into(n + 1, -1), root(n + 1);
    int first = -1, second = -1;
    for (int i = 0; i < n; i++) {
        if (into[to[i]] >= 0) {
            first = into[to[i]];
            second = i;
        } else {
            into[to[i]] = i;
        }
    }
    for (int s = 0; s <= n; s++) root[s] = s;
    for (int i = 0; i < n; i++) {
        if (i == second) continue;
        int a = findRoot(root, from[i]), b = findRoot(root, to[i]);
        if (a == b) return second >= 0 ? second : i;
        root[b] = a;  // viz: join
    }
    return second;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> from(n), to(n);
    for (int i = 0; i < n; i++) cin >> from[i] >> to[i];
    int i = extraLink(n, from, to);
    cout << from[i] << ' ' << to[i] << '\n';
    return 0;
}
