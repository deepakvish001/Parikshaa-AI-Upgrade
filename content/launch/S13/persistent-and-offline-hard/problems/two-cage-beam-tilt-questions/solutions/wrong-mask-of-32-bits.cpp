#include <bits/stdc++.h>
using namespace std;

// w[0..n-1] are the weights, plans holds {l, r, x}. Return the answers.
vector<int> smallestTilt(int n, int k, const vector<int>& w, const vector<array<int, 3>>& plans) {
    typedef unsigned long long Mask;
    const int size_ = 2 * k + 1;
    // reach[p * size_ + s]: the tilts at the cut that are joined with tilt s at point p
    vector<Mask> reach((size_t)(n + 1) * size_);
    vector<int> answer(plans.size(), -1);
    auto step = [&](int from, int to, int weight) {
        const Mask* a = &reach[(size_t)from * size_];
        Mask* b = &reach[(size_t)to * size_];
        for (int s = 0; s < size_; s++) {
            Mask m = 0;
            if (s >= weight) m |= a[s - weight];
            if (s + weight < size_) m |= a[s + weight];
            b[s] = m;
        }
    };
    struct Part {
        int lo, hi;
        vector<int> ids;
    };
    vector<Part> parts;
    Part whole{0, n, {}};
    for (int j = 0; j < (int)plans.size(); j++) whole.ids.push_back(j);
    parts.push_back(whole);
    while (!parts.empty()) {
        Part part = move(parts.back());
        parts.pop_back();
        if (part.ids.empty()) continue;
        int lo = part.lo, hi = part.hi, cut = (lo + hi) / 2;
        vector<int> here;
        Part left{lo, cut - 1, {}}, right{cut + 1, hi, {}};
        for (int j : part.ids) {
            if (plans[j][1] < cut) left.ids.push_back(j);
            else if (plans[j][0] - 1 > cut) right.ids.push_back(j);
            else here.push_back(j);
        }
        for (int s = 0; s < size_; s++) reach[(size_t)cut * size_ + s] = 1u << (s & 31);
        for (int p = cut - 1; p >= lo; p--) {
            step(p + 1, p, w[p]);  // viz: left
        }
        for (int p = cut + 1; p <= hi; p++) {
            step(p - 1, p, w[p - 1]);  // viz: right
        }
        for (int j : here) {
            Mask start = reach[(size_t)(plans[j][0] - 1) * size_ + plans[j][2] + k];
            const Mask* finish = &reach[(size_t)plans[j][1] * size_];
            for (int d = 0; d <= k && answer[j] < 0; d++) {
                if ((finish[k + d] & start) || (finish[k - d] & start)) answer[j] = d;
            }
        }
        parts.push_back(move(right));
        parts.push_back(move(left));
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, k;
    cin >> n >> q >> k;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    vector<array<int, 3>> plans(q);
    for (auto& p : plans) cin >> p[0] >> p[1] >> p[2];
    for (int a : smallestTilt(n, k, w, plans)) cout << a << '\n';
    return 0;
}
