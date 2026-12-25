#include <bits/stdc++.h>
using namespace std;

long long floorDiv(long long a, long long b) {
    long long q = a / b;
    return a % b < 0 ? q - 1 : q;
}

// The cuts of a cheapest loading with this fee; side = 1: fewest carts, side = -1: most carts.
vector<int> loading(long long fee, int side, int n, int least, const vector<long long>& before) {
    vector<long long> value(n + 1, 0), since(n + 1, 0);  // since: the load from which a start point is the best
    vector<int> carts(n + 1, 0), back(n + 1, 0), line(n + 1, 0);
    int head = 0, tail = 0;
    for (int end = least; end <= n; end++) {
        int fresh = end - least;
        if (fresh == 0 || fresh >= least) {
            long long start = -1;
            while (tail > head) {
                int old = line[tail - 1];
                long long rise = value[fresh] - value[old], run = 2 * (before[fresh] - before[old]);
                bool winsTie = false;
                if (run == 0) start = rise < 0 || (rise == 0 && winsTie) ? -1 : LLONG_MAX;
                else start = winsTie ? -floorDiv(-rise, run) : floorDiv(rise, run) + 1;
                if (start > since[tail - 1]) break;
                tail--;
                start = -1;
            }
            line[tail] = fresh;
            since[tail++] = start;
        }
        long long load = before[end];
        while (head + 1 < tail && since[head + 1] <= load) head++;
        int cut = line[head];
        value[end] = value[cut] - 2 * load * before[cut] + 2 * load * load + fee;
        carts[end] = carts[cut] + side;
        back[end] = cut;
    }
    vector<int> cuts = {n};
    while (cuts.back() != 0) cuts.push_back(back[cuts.back()]);
    reverse(cuts.begin(), cuts.end());
    return cuts;
}

// Return {wear, the k numbers of sacks}, or {-1, {}} if it is impossible.
pair<long long, vector<int>> loadCarts(int n, int k, int least, const vector<int>& weight) {
    if ((long long)k * least > n) return {-1, {}};
    vector<long long> before(n + 1, 0);
    for (int i = 0; i < n; i++) before[i + 1] = before[i] + weight[i];
    long long lo = -before[n] * before[n] - 1, hi = before[n] * before[n] + 1;
    while (lo < hi) {
        long long fee = floorDiv(lo + hi, 2);  // viz: fee
        if ((int)loading(fee, 1, n, least, before).size() - 1 <= k) hi = fee;
        else lo = fee + 1;
    }
    vector<int> few = loading(lo, 1, n, least, before), many = loading(lo, -1, n, least, before);
    int ahead = k - ((int)few.size() - 1), i = 0;
    if ((int)many.size() - 1 < k || ahead < 0) return {0, vector<int>(k, 1)};
    while (few[i + 1] < many[i + 1 + ahead]) i++;
    vector<int> cuts(many.begin(), many.begin() + i + ahead + 1);
    cuts.insert(cuts.end(), few.begin() + i + 1, few.end());
    long long wear = 0;
    vector<int> sizes;
    for (int c = 0; c < k; c++) {
        long long load = before[cuts[c + 1]] - before[cuts[c]];
        wear += load * load;
        sizes.push_back(cuts[c + 1] - cuts[c]);
    }
    return {wear, sizes};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, least;
    cin >> n >> k >> least;
    vector<int> weight(n);
    for (auto& x : weight) cin >> x;
    auto [wear, sizes] = loadCarts(n, k, least, weight);
    cout << wear << '\n';
    if (wear >= 0) {
        for (int i = 0; i < k; i++) cout << sizes[i] << (i + 1 < k ? ' ' : '\n');
    }
    return 0;
}
