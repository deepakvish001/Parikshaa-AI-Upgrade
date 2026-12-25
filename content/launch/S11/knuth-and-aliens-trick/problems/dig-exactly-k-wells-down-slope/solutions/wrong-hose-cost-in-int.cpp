#include <bits/stdc++.h>
using namespace std;

long long floorDivide(long long a, long long b) {
    return a >= 0 ? a / b : -((-a + b - 1) / b);
}

pair<long long, long long> solveFee(int n, const vector<int>& x, const vector<int>& w, const vector<int>& d, long long fee) {
    vector<long long> slope(n), base(n), runsAt(n), start(n);
    int head = 0, tail = 0;
    long long cost = 0, runs = 0, hoses = 0, moment = 0;
    for (int j = 0; j < n; j++) {
        long long here = x[j];
        long long high = cost + d[j] + fee + (int)((unsigned)here * (unsigned)hoses) - moment;
        long long more = runs + 1, begin = 0;
        while (tail > head) {
            long long gap = here - slope[tail - 1], diff = high - base[tail - 1];
            begin = more < runsAt[tail - 1] ? floorDivide(diff + gap - 1, gap) : floorDivide(diff, gap) + 1;
            if (begin > start[tail - 1]) break;
            tail--;
            begin = 0;
        }
        slope[tail] = here;
        base[tail] = high;
        runsAt[tail] = more;
        start[tail] = begin;
        tail++;
        hoses += w[j];
        moment += w[j] * here;
        while (head + 1 < tail && start[head + 1] <= hoses) head++;
        cost = base[head] - slope[head] * hoses + moment;
        runs = runsAt[head];
    }
    return {cost, runs};
}

// x, w, d are indexed from 0. Return the smallest total cost.
long long cheapestWells(int n, int k, const vector<int>& x, const vector<int>& w, const vector<int>& d) {
    long long low = -2000000000LL, high = 60000000000LL;
    while (low < high) {
        long long mid = low + (high - low) / 2;
        long long runs = solveFee(n, x, w, d, mid).second;  // viz: fee
        if (runs <= k) high = mid;
        else low = mid + 1;
    }
    return solveFee(n, x, w, d, low).first - low * k;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> x(n), w(n), d(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> w[i] >> d[i];
    cout << cheapestWells(n, k, x, w, d) << '\n';
    return 0;
}
