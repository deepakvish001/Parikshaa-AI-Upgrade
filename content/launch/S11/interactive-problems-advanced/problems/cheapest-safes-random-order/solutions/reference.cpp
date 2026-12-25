#include <bits/stdc++.h>
using namespace std;

static vector<int> strength;
static long long used = 0, limitQ = 0;

bool ask(int i, int c) {
    if (++used > limitQ) {
        puts("Too many questions");
        exit(0);
    }
    return c >= strength[i - 1];
}

vector<int> cheapestSafes(int m, int k) {
    vector<int> order(m);
    for (int i = 0; i < m; i++) order[i] = i + 1;
    mt19937 rng(771);
    shuffle(order.begin(), order.end(), rng);
    vector<pair<int, int>> best;
    for (int i : order) {
        int cap = 1000000000;
        if ((int)best.size() == k) {
            auto [worst, who] = best.back();
            cap = i < who ? worst : worst - 1;
            if (cap < 1 || !ask(i, cap)) continue;  // viz: test
        }
        int lo = 1, hi = cap;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (ask(i, mid)) hi = mid;
            else lo = mid + 1;
        }
        best.insert(lower_bound(best.begin(), best.end(), make_pair(lo, i)), {lo, i});  // viz: keep
        if ((int)best.size() > k) best.pop_back();
    }
    vector<int> answer;
    for (auto& p : best) answer.push_back(p.second);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, k;
    cin >> m >> k;
    strength.resize(m);
    for (int& x : strength) cin >> x;
    limitQ = m + 40000LL;
    vector<int> answer = cheapestSafes(m, k);
    for (size_t i = 0; i < answer.size(); i++) printf("%d%c", answer[i], i + 1 == answer.size() ? '\n' : ' ');
    return 0;
}
