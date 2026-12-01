#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): it builds every order of the entries by position, with the balance check,
// and only removes repeats at the end with a set. With 15 equal amounts there are 15! = 1.3 * 10^12
// position orders behind every single list of amounts.
int n;
vector<int> a, path;
vector<bool> used;
set<vector<int>> seen;

void build(int balance) {
    if ((int)path.size() == n) {
        seen.insert(path);
        return;
    }
    for (int i = 0; i < n; i++) {
        if (used[i] || balance + a[i] < 0) continue;
        used[i] = true;
        path.push_back(a[i]);
        build(balance + a[i]);
        path.pop_back();
        used[i] = false;
    }
}

int main() {
    int c;
    cin >> n >> c;
    a.resize(n);
    for (auto& v : a) cin >> v;
    used.assign(n, false);
    build(c);
    cout << seen.size() << '\n';
    if (!seen.empty()) {
        const vector<int>& f = *seen.begin();
        for (int i = 0; i < n; i++) cout << f[i] << (i + 1 < n ? ' ' : '\n');
    }
    return 0;
}
