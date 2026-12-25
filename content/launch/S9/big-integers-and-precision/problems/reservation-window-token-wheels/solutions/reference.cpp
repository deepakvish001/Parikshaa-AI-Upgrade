#include <bits/stdc++.h>
using namespace std;

// k holds the decimal digits of the number of presses. Return the wheels after k presses.
vector<long long> afterPresses(const vector<long long>& size, const vector<long long>& now, const string& k) {
    const long long BASE = 1000000000LL;
    vector<long long> big;
    for (int end = k.size(); end > 0; end -= 9) {
        int start = max(0, end - 9);
        big.push_back(stoll(k.substr(start, end - start)));
    }
    vector<long long> result = now;
    for (int i = (int)size.size() - 1; i >= 0; i--) {
        long long add = result[i];
        for (size_t j = 0; add > 0; j++) {
            if (j == big.size()) big.push_back(0);
            add += big[j];
            big[j] = add % BASE;
            add /= BASE;
        }
        long long rem = 0;
        for (int j = (int)big.size() - 1; j >= 0; j--) {
            long long cur = rem * BASE + big[j];
            big[j] = cur / size[i];
            rem = cur % size[i];
        }
        while (!big.empty() && big.back() == 0) big.pop_back();
        result[i] = rem;  // viz: wheel
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> size(n), now(n);
    for (auto& x : size) cin >> x;
    for (auto& x : now) cin >> x;
    string k;
    cin >> k;
    vector<long long> result = afterPresses(size, now, k);
    for (int i = 0; i < n; i++) cout << result[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
