// Wrong: skips a[i] == a[i - 1] whenever i > 0 instead of i > start, so an order can never
// hold the same price twice in a row.
#include <bits/stdc++.h>
using namespace std;
int n, k;
vector<int> a, cur;
vector<string> out;
void build(int start, int left) {
    if (left == 0) {
        string s;
        for (size_t i = 0; i < cur.size(); i++) s += (i ? " " : "") + to_string(cur[i]);
        out.push_back(s);
        return;
    }
    for (int i = start; i < n; i++) {
        if (i > 0 && a[i] == a[i - 1]) continue;
        if (a[i] > left) break;
        cur.push_back(a[i]);
        build(i + 1, left - a[i]);
        cur.pop_back();
    }
}
int main() {
    cin >> n >> k;
    a.resize(n);
    for (auto &x : a) cin >> x;
    sort(a.begin(), a.end());
    build(0, k);
    for (auto &s : out) cout << s << "\n";
    cout << out.size() << "\n";
}
