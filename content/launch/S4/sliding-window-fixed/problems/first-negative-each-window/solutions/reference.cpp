#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    deque<int> neg;  // 0-based indices of the losses seen so far, oldest at the front
    string out;
    for (int i = 0; i < n; i++) {
        if (a[i] < 0) {
            neg.push_back(i);  // viz: push
        }
        if (i >= k - 1) {
            // The window that ends at i is i - k + 1 .. i. Drop the losses that are left of it.
            while (!neg.empty() && neg.front() < i - k + 1) {
                neg.pop_front();  // viz: drop
            }
            long long first = neg.empty() ? 0 : a[neg.front()];  // viz: emit
            if (i > k - 1) out += ' ';
            out += to_string(first);
        }
    }
    cout << out << "\n";
    return 0;
}
