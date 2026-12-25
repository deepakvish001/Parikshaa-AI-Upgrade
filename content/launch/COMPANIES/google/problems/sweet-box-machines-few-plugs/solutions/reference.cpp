#include <bits/stdc++.h>
using namespace std;

struct Machine {
    long long t, b, r;
};

// Return the smallest number of minutes.
long long minMinutes(int k, long long total, const vector<Machine>& machines) {
    vector<long long> counts(machines.size());
    auto packed = [&](long long minutes) {
        for (size_t i = 0; i < machines.size(); i++) {
            auto [t, b, r] = machines[i];
            long long round = b * t + r;
            long long boxes = minutes / round * b + min(b, minutes % round / t);
            counts[i] = min(total, boxes);
        }
        nth_element(counts.begin(), counts.begin() + k - 1, counts.end(), greater<long long>());
        long long sum = 0;
        for (int i = 0; i < k; i++) sum += counts[i];
        return sum;
    };
    long long low = 0;
    long long high = total * machines[0].t + total / machines[0].b * machines[0].r;
    while (low < high) {
        long long mid = (low + high) / 2;
        long long got = packed(mid);  // viz: try
        if (got >= total) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long total;
    cin >> n >> k >> total;
    vector<Machine> machines(n);
    for (auto& m : machines) cin >> m.t >> m.b >> m.r;
    cout << minMinutes(k, total, machines) << '\n';
    return 0;
}
