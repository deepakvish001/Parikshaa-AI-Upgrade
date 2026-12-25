#include <bits/stdc++.h>
using namespace std;

// a, w, lo, hi are for days 0..n-1 (lo[0] = hi[0] = 0). Return the smallest total loss.
long long leastLoss(int n, const vector<long long>& a, const vector<long long>& w, const vector<long long>& lo, const vector<long long>& hi) {
    priority_queue<pair<long long, long long>> left;
    priority_queue<pair<long long, long long>, vector<pair<long long, long long>>, greater<pair<long long, long long>>> right;
    long long shiftLeft = 0, shiftRight = 0;
    int best = 0;
    for (int i = 0; i < n; i++) {
        shiftLeft += lo[i];
        shiftRight += hi[i];
        long long place = a[i], rest = w[i], moved = 0;
        while (rest && !left.empty() && left.top().first + shiftLeft > place) {
            auto [key, have] = left.top();
            left.pop();
            long long top = key + shiftLeft, take = min(rest, have);
            if (take < have) left.push({key, have - take});
            right.push({top - shiftRight, take});
            best += take * (top - place);
            moved += take;
            rest -= take;
        }
        if (moved) left.push({place - shiftLeft, moved});
        if (rest) right.push({place - shiftRight, rest});
        rest = w[i];
        moved = 0;
        while (rest && !right.empty() && right.top().first + shiftRight < place) {
            auto [key, have] = right.top();
            right.pop();
            long long top = key + shiftRight, take = min(rest, have);
            if (take < have) right.push({key, have - take});
            left.push({top - shiftLeft, take});
            best += take * (place - top);
            moved += take;
            rest -= take;
        }
        if (moved) right.push({place - shiftRight, moved});
        if (rest) left.push({place - shiftLeft, rest});  // viz: day
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), w(n), lo(n, 0), hi(n, 0);
    for (int i = 0; i < n; i++) {
        cin >> a[i] >> w[i];
        if (i) cin >> lo[i] >> hi[i];
    }
    cout << leastLoss(n, a, w, lo, hi) << '\n';
    return 0;
}
