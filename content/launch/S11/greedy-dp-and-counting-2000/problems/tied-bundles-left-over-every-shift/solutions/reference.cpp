#include <bits/stdc++.h>
using namespace std;

long long totalLeft(const vector<int>& a) {
    int n = a.size();
    vector<vector<pair<int, long long>>> table(n);
    vector<long long> whole(n + 1, 0);
    long long total = 0;
    for (int x = n - 1; x >= 0; x--) {
        int level = a[x], last = x;
        long long before = 0;
        table[x].push_back({x, 0});
        while (true) {
            int y = last + 1;
            if (y == n) {
                whole[x] = before + 1;
                break;
            }
            int step = level - a[y];
            if (step < 0 || step >= (int)table[y].size()) {
                whole[x] = before + (n - last) + whole[y];
                break;
            }
            auto [reach, inner] = table[y][step];
            before += reach - last + inner;  // viz: tie
            last = reach;
            level++;
            table[x].push_back({last, before});
        }
        total += whole[x];
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << totalLeft(a) << '\n';
    return 0;
}
