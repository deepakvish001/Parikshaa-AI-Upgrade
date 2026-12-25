#include <bits/stdc++.h>
using namespace std;

// Return the court of each group (0 = goes home).
vector<int> assignCourts(int n, int k, long long c, const vector<long long>& a, const vector<long long>& d, const vector<long long>& p) {
    vector<long long> ready(k, 0);
    vector<int> result;
    for (int i = 0; i < n; i++) {
        int court = -1;
        for (int j = 0; j < k; j++)
            if (ready[j] <= a[i]) {
                court = j;
                break;
            }
        if (court < 0) {
            int best = 0;
            for (int j = 1; j < k; j++)
                if (ready[j] < ready[best]) best = j;
            if (ready[best] - a[i] <= p[i]) court = best;
        }
        if (court >= 0) ready[court] = max(a[i], ready[court]) + d[i] + c;
        result.push_back(court + 1);
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long c;
    cin >> n >> k >> c;
    vector<long long> a(n), d(n), p(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> d[i] >> p[i];
    vector<int> result = assignCourts(n, k, c, a, d, p);
    for (int i = 0; i < n; i++) cout << result[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
