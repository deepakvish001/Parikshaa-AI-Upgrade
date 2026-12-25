#include <bits/stdc++.h>
using namespace std;

long long largestSquare(long long w, long long h, const vector<long long>& xs, const vector<long long>& ys) {
    vector<pair<long long, long long>> posts;
    for (size_t i = 0; i < xs.size(); i++) posts.push_back({xs[i], ys[i]});
    sort(posts.begin(), posts.end());
    int n = posts.size();
    auto fits = [&](long long s) {
        multiset<long long> inside = {0, h};
        int big = h >= s;
        vector<long long> starts = {0};
        for (auto& p : posts)
            if (p.first <= w - s) starts.push_back(p.first);
        int left = 0, right = 0;
        for (long long a : starts) {
            while (right < n && posts[right].first < a + s) {
                long long y = posts[right].second;
                auto at = inside.lower_bound(y);
                long long above = *at, below = at == inside.begin() ? 0 : *prev(at);
                big += (y - below >= s) + (above - y >= s) - (above - below >= s);
                inside.insert(at, y);
                right++;
            }
            while (left < right && posts[left].first <= a) {
                long long y = posts[left].second;
                auto at = inside.lower_bound(y);
                if (at == inside.begin()) ++at;
                long long below = *prev(at), above = *next(at);
                big += (above - below >= s) - (y - below >= s) - (above - y >= s);
                inside.erase(y);
                if (inside.empty() || *inside.begin() != 0) inside.insert(0);
                if (*inside.rbegin() != h) inside.insert(h);
                left++;
            }
            if (big) return true;  // viz: strip
        }
        return false;
    };
    long long low = 1, high = min(w, h);
    while (low < high) {
        long long mid = (low + high + 1) / 2;
        if (fits(mid)) low = mid;
        else high = mid - 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long w, h;
    int n;
    cin >> w >> h >> n;
    vector<long long> xs(n), ys(n);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i];
    cout << largestSquare(w, h, xs, ys) << '\n';
    return 0;
}
