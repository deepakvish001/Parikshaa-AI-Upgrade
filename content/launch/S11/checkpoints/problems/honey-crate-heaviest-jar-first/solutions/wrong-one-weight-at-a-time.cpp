#include <bits/stdc++.h>
using namespace std;

const int LOGW = 17;
const int SIZEW = 1 << LOGW;

vector<pair<long long, long long>> packCrates(const vector<pair<int, long long>>& events) {
    vector<long long> cnt(SIZEW + 1, 0), tot(SIZEW + 1, 0);
    vector<pair<long long, long long>> answers;
    for (auto [kind, x] : events) {
        if (kind != 3) {
            int step = kind == 1 ? 1 : -1;
            for (int i = (int)x; i <= SIZEW; i += i & -i) {
                cnt[i] += step;
                tot[i] += step * x;
            }
            continue;
        }
        long long free = x, taken = 0;
        while (true) {
            long long k = 0, s = 0;
            for (int i = (int)std::min<long long>(free, SIZEW); i > 0; i &= i - 1) {
                k += cnt[i];
                s += tot[i];
            }
            if (k == 0) break;
            int limit = (int)std::min<long long>(free, SIZEW);
            for (int w = limit; w > 0 && free > 0; w--) {
                long long have = 0;
                for (int i = w; i > 0; i &= i - 1) have += cnt[i];
                for (int i = w - 1; i > 0; i &= i - 1) have -= cnt[i];
                long long use = std::min<long long>(have, free / w);
                taken += use;
                free -= use * w;
            }
            break;
        }
        answers.push_back({taken, free});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<pair<int, long long>> events(q);
    for (auto& e : events) cin >> e.first >> e.second;
    for (auto [taken, free] : packCrates(events)) cout << taken << ' ' << free << '\n';
    return 0;
}
