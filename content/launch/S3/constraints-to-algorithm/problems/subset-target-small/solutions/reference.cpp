#include <bits/stdc++.h>
using namespace std;

// sums holds the total of every subset of the invoices seen so far.
// Each new invoice doubles the list: old totals, then old totals + x. 2^20 = 1048576 totals at most.
// A total reaches 20 * 10^9 = 2 * 10^10, past int, so the totals are long long.
string canPay(const vector<long long>& a, long long t) {
    vector<long long> sums;
    sums.reserve(1 << a.size());
    sums.push_back(0);
    for (long long x : a) {
        size_t size = sums.size();
        for (size_t i = 0; i < size; i++) {
            sums.push_back(sums[i] + x);                         // viz: add
        }
    }
    bool found = find(sums.begin(), sums.end(), t) != sums.end();   // viz: check
    return found ? "YES" : "NO";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    string answer = canPay(a, t);                                // viz: answer
    cout << answer << '\n';
    return 0;
}
