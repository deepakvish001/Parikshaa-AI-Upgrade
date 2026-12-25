#include <bits/stdc++.h>
using namespace std;

long long cratesSold(int L, long long C, const vector<long long>& a, const vector<long long>& b) {
    int n = a.size();
    vector<long long> left(n, 0);
    int head = 0;
    long long stored = 0;
    int sold = 0;
    for (int day = 0; day < n; day++) {
        left[day] = a[day];
        stored += a[day];
        long long want = b[day];
        while (want > 0 && head <= day) {
            long long take = min(want, left[head]);
            left[head] -= take;
            want -= take;
            stored -= take;
            sold += take;
            if (left[head] == 0) head++;
        }
        int old = day - L + 1;  // viz: night
        if (old >= head) {
            stored -= left[old];
            head = old + 1;
        }
        while (stored > C) {
            long long cut = min(stored - C, left[head]);
            left[head] -= cut;
            stored -= cut;
            if (left[head] == 0) head++;
        }
    }
    return sold;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    long long C;
    cin >> n >> L >> C;
    vector<long long> a(n), b(n);
    for (auto& x : a) cin >> x;
    for (auto& x : b) cin >> x;
    cout << cratesSold(L, C, a, b) << '\n';
    return 0;
}
