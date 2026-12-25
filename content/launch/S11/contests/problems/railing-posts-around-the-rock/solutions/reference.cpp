#include <bits/stdc++.h>
using namespace std;

static bool enough(const vector<int>& posts, const vector<pair<int, int>>& rocks, int k, int d) {
    int used = 0;
    size_t j = 0;
    long long cur = posts[0];
    for (size_t i = 1; i < posts.size(); i++) {
        while (posts[i] - cur > d) {
            long long pos = cur + d;
            while (j < rocks.size() && rocks[j].second <= pos) j++;
            if (j < rocks.size() && rocks[j].first < pos) pos = rocks[j].first;
            if (pos <= cur) return false;
            cur = pos;
            used++;  // viz: post
            if (used > k) return false;
        }
        cur = posts[i];
    }
    return true;
}
// posts is increasing; rocks holds {x, y} from left to right. Return the smallest widest gap.
int smallestGap(const vector<int>& posts, const vector<pair<int, int>>& rocks, int k) {
    int lo = 1, hi = 1;
    for (size_t i = 1; i < posts.size(); i++) hi = max(hi, posts[i] - posts[i - 1]);
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;  // viz: mid
        if (enough(posts, rocks, k, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, z, k;
    cin >> n >> z >> k;
    vector<int> posts(n);
    for (int& x : posts) cin >> x;
    vector<pair<int, int>> rocks(z);
    for (auto& r : rocks) cin >> r.first >> r.second;
    cout << smallestGap(posts, rocks, k) << '\n';
    return 0;
}
