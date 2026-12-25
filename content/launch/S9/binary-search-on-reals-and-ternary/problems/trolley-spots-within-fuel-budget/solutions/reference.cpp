#include <bits/stdc++.h>
using namespace std;

// Return the length of the affordable positions, or -1.
double goodStretch(const vector<int>& pos, const vector<int>& reach, const vector<int>& rate, long long budget) {
    long long slope = 0;
    for (int r : rate) {
        slope += r;  // viz: bay
    }
    auto cost = [&](long long x) {
        long long total = 0;
        for (size_t i = 0; i < pos.size(); i++) total += rate[i] * max(0LL, llabs(x - pos[i]) - reach[i]);
        return total;
    };
    const long long edge = 2000000;
    long long low = -edge, high = edge;
    while (low < high) {
        long long mid = (low + high) >> 1;
        if (cost(mid + 1) >= cost(mid)) high = mid;
        else low = mid + 1;
    }
    long long best = low;
    if (cost(best) > budget) return -1;
    auto endOf = [&](int side) {
        long long far = side * edge;
        long long f = cost(far);
        if (f <= budget) return far + side * (double)(budget - f) / slope;
        long long inside = best, outside = far;
        while (llabs(outside - inside) > 1) {
            long long mid = (inside + outside) / 2;
            if (cost(mid) <= budget) inside = mid;
            else outside = mid;
        }
        long long a = cost(inside), b = cost(outside);
        return inside + side * (double)(budget - a) / (b - a);
    };
    return endOf(1) - endOf(-1);  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long budget;
    cin >> n >> budget;
    vector<int> pos(n), reach(n), rate(n);
    for (int i = 0; i < n; i++) cin >> pos[i] >> reach[i] >> rate[i];
    double answer = goodStretch(pos, reach, rate, budget);
    if (answer == -1) printf("-1\n");
    else printf("%.9f\n", answer);
    return 0;
}
