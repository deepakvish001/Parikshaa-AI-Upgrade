#include <bits/stdc++.h>
using namespace std;

// every lot needs p minutes; lot i arrives at r[i] and must be done by d[i]
long long closingMinute(long long p, const vector<long long>& r, const vector<long long>& d) {
    int n = r.size();
    vector<pair<long long, long long>> lots(n);
    for (int i = 0; i < n; i++) lots[i] = {r[i], d[i]};
    sort(lots.begin(), lots.end());
    vector<long long> dues(d.begin(), d.end());
    sort(dues.begin(), dues.end());
    dues.erase(unique(dues.begin(), dues.end()), dues.end());
    vector<long long> start = dues;
    vector<pair<long long, long long>> gaps;  // (low, high): no start strictly inside; rightmost first
    int m = dues.size(), first = m;
    for (int i = n - 1; i >= 0;) {
        long long release = lots[i].first;
        while (i >= 0 && lots[i].first == release) {
            int k = lower_bound(dues.begin(), dues.end(), lots[i].second) - dues.begin();
            first = min(first, k);
            for (int j = k; j < m; j++) {
                long long s = start[j] - p;
                int lo = 0, hi = gaps.size();
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (gaps[mid].second > s) lo = mid + 1;
                    else hi = mid;
                }
                if (lo > 0 && gaps[lo - 1].first < s) s = gaps[lo - 1].first;
                start[j] = s;
            }
            i--;
        }
        long long latest = *min_element(start.begin() + first, start.end());
        if (latest < release) return -1;
        if (latest < release + p) {  // viz: gap
            long long low = latest - p, high = release;
            while (!gaps.empty() && high > gaps.back().first) {
                high = max(high, gaps.back().second);
                gaps.pop_back();
            }
            gaps.push_back({low, high});
        }
    }
    long long now = 0;
    int at = 0, gap = (int)gaps.size() - 1;
    priority_queue<long long, vector<long long>, greater<long long>> waiting;
    for (int done = 0; done < n; done++) {
        if (waiting.empty()) now = max(now, lots[at].first);
        while (gap >= 0 && gaps[gap].second <= now) gap--;
        if (gap >= 0 && gaps[gap].first < now) now = gaps[gap].second;
        while (at < n && lots[at].first <= now) waiting.push(lots[at++].second);
        long long due = waiting.top();
        waiting.pop();
        if (now + p > due) return -1;  // viz: weigh
        now += p;
    }
    return now;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long p;
    cin >> n >> p;
    vector<long long> r(n), d(n);
    for (int i = 0; i < n; i++) cin >> r[i] >> d[i];
    cout << closingMinute(p, r, d) << '\n';
    return 0;
}
