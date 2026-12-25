#include <bits/stdc++.h>
using namespace std;

// arrive[i] and need[i] describe traveller i. Return the sum modulo 1000000007.
long long finishSum(const vector<int>& arrive, const vector<int>& need) {
    const long long M = 1000000007;
    vector<pair<long long, long long>> stack;
    long long done = 0, bestSum = 0, total = 0;
    for (size_t r = 0; r < arrive.size(); r++) {
        long long value = arrive[r] - done;
        done += need[r];
        long long width = 1;
        while (!stack.empty() && stack.back().first <= value) {
            bestSum -= stack.back().first * stack.back().second;
            width += stack.back().second;
            stack.pop_back();
        }
        stack.push_back({value, width});
        bestSum += value * width;
        total = (total + (bestSum + done * (long long)(r + 1)) % M) % M;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> arrive(n), need(n);
    for (int i = 0; i < n; i++) cin >> arrive[i] >> need[i];
    cout << finishSum(arrive, need) << '\n';
    return 0;
}
