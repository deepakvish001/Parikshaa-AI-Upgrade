#include <bits/stdc++.h>
using namespace std;

// Return the largest strength of stones that weigh exactly target, or -1.
long long bestCounterweight(long long target, const vector<int>& weight, const vector<int>& strength, const vector<long long>& stock) {
    const long long NONE = LLONG_MIN / 4;
    int n = weight.size(), widest = *max_element(weight.begin(), weight.end());
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    stable_sort(order.begin(), order.end(), [&](int i, int j) { return strength[i] * weight[j] > strength[j] * weight[i]; });
    long long rest = target, total = 0;
    vector<long long> taken(n, 0);
    int edge = n;  // place in the order of the first kind that is not used up
    for (int t = 0; t < n; t++) {
        int i = order[t];
        taken[i] = min(stock[i], rest / weight[i]);
        rest -= taken[i] * weight[i];
        total += taken[i] * strength[i];
        if (taken[i] < stock[i]) {
            edge = t;
            break;
        }
    }
    if (edge == n) return rest == 0 ? total : -1;
    long long reach = 2 * widest - 1;
    int low = widest * widest, size = low + rest + 1;
    vector<long long> best(size, NONE), after(size), key(size);
    vector<int> wait(size);
    best[low] = 0;
    auto move = [&](int w, long long gain, long long most, bool down) {
        fill(after.begin(), after.end(), NONE);
        for (int begin = 0; begin < min(w, size); begin++) {
            int head = 0, tail = 0, x = down ? size - 1 - begin : begin;
            for (int turn = 0; x >= 0 && x < size; turn++, x += down ? -w : w) {
                if (best[x] != NONE) {
                    key[turn] = best[x] - turn * gain;
                    while (tail > head && key[wait[tail - 1]] <= key[turn]) tail--;
                    wait[tail++] = turn;
                }
                if (head < tail && wait[head] < turn - most) head++;
                if (head < tail) after[x] = key[wait[head]] + turn * gain;
            }
        }
        swap(best, after);
    };
    for (int t = 0; t < n; t++) {
        int i = order[t];
        long long out = min(taken[i], reach), left = min(stock[i] - taken[i], reach);
        if (out > 0 && false) {
            move(weight[i], -strength[i], out, true);  // viz: out
        }
        if (t >= edge && left > 0) {
            move(weight[i], strength[i], left, false);  // viz: add
        }
    }
    return best[low + rest] == NONE ? -1 : total + best[low + rest];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long target;
    cin >> n >> target;
    vector<int> weight(n), strength(n);
    vector<long long> stock(n);
    for (int i = 0; i < n; i++) cin >> weight[i] >> strength[i] >> stock[i];
    cout << bestCounterweight(target, weight, strength, stock) << '\n';
    return 0;
}
