#include <bits/stdc++.h>
using namespace std;

// Mistake: pushes every loss into the queue but never drops the indices that have left the
// window. Once a loss is seen, it is printed for every later window, even after it is gone.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    deque<int> neg;
    string out;
    for (int i = 0; i < n; i++) {
        if (a[i] < 0) neg.push_back(i);
        if (i >= k - 1) {
            long long first = neg.empty() ? 0 : a[neg.front()];
            if (i > k - 1) out += ' ';
            out += to_string(first);
        }
    }
    cout << out << "\n";
    return 0;
}
