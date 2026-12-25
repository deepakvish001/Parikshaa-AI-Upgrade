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
        long long free = (int)x, taken = 0;
        while (true) {
            long long k = 0, s = 0;
            for (int i = (int)std::min<long long>(free, SIZEW); i > 0; i &= i - 1) {
                k += cnt[i];
                s += tot[i];
            }
            if (k == 0) break;
            if (s <= free) {
                taken += k;
                free -= s;
                break;
            }
            long long need = s - free, below = 0, total = 0;
            int pos = 0;
            for (int half = SIZEW; half > 0; half >>= 1) {
                if (pos + half <= SIZEW && total + tot[pos + half] < need) {
                    pos += half;
                    total += tot[pos];
                    below += cnt[pos];
                }
            }
            long long w = pos + 1;
            long long left = (need - total + w - 1) / w;
            taken += k - below - left;
            free -= s - total - left * w;  // viz: jump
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
