#include <bits/stdc++.h>
using namespace std;

// Return the number of allowed ways modulo 10^9 + 7.
long long countSplits(const vector<int>& a) {
    const long long mod = 1000000007;
    struct Entry { int value, at; long long own, same; };
    vector<Entry> stack;
    vector<long long> prefix = {0, 1};
    long long ways = 1, held = 0;
    for (int r = 0; r < (int)a.size(); r++) {
        int value = a[r];
        while (!stack.empty() && stack.back().value < value) {  // viz: pop
            held = (held - stack.back().own + mod) % mod;
            stack.pop_back();
        }
        long long same = ways;
        if (!stack.empty() && stack.back().value == value) same = (same + stack.back().same) % mod;
        stack.push_back({value, r, ways, same});
        held = (held + ways) % mod;
        int low = partition_point(stack.begin(), stack.end(), [&](const Entry& e) { return e.value > value; }) - stack.begin();
        int after = low ? stack[low - 1].at + 1 : 0;
        ways = (held + prefix[r + 1] - prefix[after] - same + 2 * mod) % mod;  // viz: add
        prefix.push_back((prefix.back() + ways) % mod);
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countSplits(a) << '\n';
    return 0;
}
