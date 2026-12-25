#include <bits/stdc++.h>
using namespace std;

int feels(int t, int h) {
    return h > 60 ? t + (h - 60) / 4 : t;
}

int hotDays(const vector<int>& t, const vector<int>& h, int limit) {
    int days = 0;
    for (size_t i = 0; i < t.size(); i++) {
        if (feels(t[i], h[i]) >= limit) days++;  // viz: day
    }
    return days;
}

int main() {
    int n, limit;
    cin >> n >> limit;
    vector<int> t(n), h(n);
    for (int& x : t) cin >> x;
    for (int& x : h) cin >> x;
    cout << hotDays(t, h, limit) << '\n';
    return 0;
}
