#include <bits/stdc++.h>
using namespace std;

vector<int> pullBlocks(const vector<int>& level, const vector<long long>& left, const vector<long long>& right, const vector<int>& orders) {
    int n = level.size();
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) {
        return level[a] != level[b] ? level[a] < level[b] : left[a] < left[b];
    });
    vector<long long> lefts(n), rights(n);
    for (int k = 0; k < n; k++) {
        lefts[k] = left[order[k]];
        rights[k] = right[order[k]];
    }
    vector<int> start(n + 3, 0);
    for (int h : level) start[h + 1]++;
    for (int h = 1; h < n + 3; h++) start[h] += start[h - 1];
    vector<int> low(n, 0), high(n, -1), from(n, 0), to(n, 0);
    auto firstRight = [&](int a, int z, long long x) {
        return int(upper_bound(rights.begin() + a, rights.begin() + z, x) - rights.begin());
    };
    auto firstLeft = [&](int a, int z, long long x) {
        return int(lower_bound(lefts.begin() + a, lefts.begin() + z, x) - lefts.begin());
    };
    for (int i = 0; i < n; i++) {
        int h = level[i];
        if (h > 1) {
            low[i] = firstRight(start[h - 1], start[h], left[i]);
            high[i] = firstLeft(start[h - 1], start[h], right[i]) - 1;
        }
        from[i] = firstRight(start[h + 1], start[h + 2], left[i]);
        to[i] = firstLeft(start[h + 1], start[h + 2], right[i]);
    }
    vector<char> gone(n, 0);
    auto falls = [&](int i) {
        int a = low[i], z = high[i];
        while (a <= z && gone[order[a]]) a++;
        while (a <= z && gone[order[z]]) z--;
        low[i] = a;
        high[i] = z;
        if (a > z) return true;
        long long middle = left[i] + right[i];
        return middle < 2 * max(left[i], lefts[a]) || middle > 2 * min(right[i], rights[z]);
    };
    vector<int> answers;
    for (int b : orders) {
        int total = -1;
        if (!gone[b - 1]) {
            gone[b - 1] = 1;
            vector<int> stack = {b - 1};
            total = 0;
            while (!stack.empty()) {
                int x = stack.back();
                stack.pop_back();
                for (int k = from[x]; k < to[x]; k++) {
                    int i = order[k];
                    if (!gone[i] && falls(i)) {  // viz: check
                        gone[i] = 1;
                        stack.push_back(i);
                        total++;
                    }
                }
            }
        }
        answers.push_back(total);  // viz: order
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> level(n), orders(q);
    vector<long long> left(n), right(n);
    for (int i = 0; i < n; i++) cin >> level[i] >> left[i] >> right[i];
    for (int i = 0; i < q; i++) cin >> orders[i];
    for (int value : pullBlocks(level, left, right, orders)) cout << value << '\n';
    return 0;
}
