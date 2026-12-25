#include <bits/stdc++.h>
using namespace std;

// Return the number of runs whose XOR equals their largest number.
long long countRuns(int n, const vector<int>& a) {
    vector<int> first(n, -1), last(n, n), stack, prefix(n + 1, 0);
    for (int i = 0; i < n; i++) {
        while (!stack.empty() && a[stack.back()] < a[i]) {
            last[stack.back()] = i;
            stack.pop_back();
        }
        int back = (int)stack.size() - 1;
        while (back >= 0 && a[stack[back]] == a[i]) back--;
        first[i] = back < 0 ? -1 : stack[back];
        stack.push_back(i);
    }
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];
    const long long base = n + 1;
    vector<long long> keys(n + 1);
    for (int i = 0; i <= n; i++) keys[i] = prefix[i] * base + i;
    sort(keys.begin(), keys.end());
    auto inside = [&](long long value, int low, int high) {
        return lower_bound(keys.begin(), keys.end(), value * base + high + 1) -
               lower_bound(keys.begin(), keys.end(), value * base + low);
    };
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int left = first[i], right = last[i];
        bool shortLeft = i - left <= right - i;  // viz: pick
        if (shortLeft) {
            for (int start = left + 1; start <= i; start++) total += inside(prefix[start] ^ a[i], i + 1, right);
        } else {
            for (int end = i + 1; end <= right; end++) total += inside(prefix[end] ^ a[i], left + 1, i);
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countRuns(n, a) << '\n';
    return 0;
}
