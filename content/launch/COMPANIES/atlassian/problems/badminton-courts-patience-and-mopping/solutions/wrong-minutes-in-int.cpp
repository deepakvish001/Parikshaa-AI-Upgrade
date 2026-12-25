#include <bits/stdc++.h>
using namespace std;

// Return the court of each group (0 = goes home).
vector<int> assignCourts(int n, int k, long long c, const vector<long long>& a, const vector<long long>& d, const vector<long long>& p) {
    priority_queue<int, vector<int>, greater<int>> freeCourts;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> busy;
    for (int j = 1; j <= k; j++) freeCourts.push(j);
    vector<int> result;
    for (int i = 0; i < n; i++) {
        while (!busy.empty() && busy.top().first <= a[i]) {
            freeCourts.push(busy.top().second);
            busy.pop();
        }
        int court = 0;
        long long start = a[i];
        if (!freeCourts.empty()) {
            court = freeCourts.top();
            freeCourts.pop();
        } else if (busy.top().first - a[i] <= p[i]) {
            start = busy.top().first;
            court = busy.top().second;
            busy.pop();
        }
        if (court) busy.push({(int)(start + d[i] + c), court});
        result.push_back(court);  // viz: serve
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
