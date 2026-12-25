#include <bits/stdc++.h>
using namespace std;

long long fewestCables(int n, const vector<long long>& a) {
    vector<long long> left = a;
    long long used = 0;
    while (true) {
        bool any = false, hole = false;
        for (int i = 0; i < n; i++) {
            if (left[i] > 0) any = true;
            else hole = true;
        }
        if (!any) break;
        if (!hole) {
            used++;
            for (int i = 0; i < n; i++) left[i]--;
            continue;
        }
        vector<char> on(n, 0);
        for (int i = 0; i < n; i++) on[i] = left[i] > 0;
        for (int i = 0; i < n; i++) {
            if (on[i] && !on[(i + n - 1) % n]) used++;
            if (on[i]) left[i]--;
        }
    }
    long long top = 0;
    for (int i = 0; i < n; i++) top = max(top, a[i]);
    return max(used, top);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << fewestCables(n, a) << '\n';
    return 0;
}
