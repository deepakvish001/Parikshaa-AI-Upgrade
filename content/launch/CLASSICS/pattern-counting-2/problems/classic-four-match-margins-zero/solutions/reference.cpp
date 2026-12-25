#include <bits/stdc++.h>
using namespace std;

// Return the number of picks with a[i] + b[j] + c[k] + d[l] == 0.
long long countChoices(int n, const vector<int>& a, const vector<int>& b, const vector<int>& c, const vector<int>& d) {
    vector<int> left, right;
    left.reserve(n * n);
    right.reserve(n * n);
    for (int x : a) for (int y : b) left.push_back(x + y);  // viz: store
    for (int z : c) for (int w : d) right.push_back(-z - w);  // viz: look
    sort(left.begin(), left.end());
    sort(right.begin(), right.end());
    long long total = 0;
    size_t i = 0, j = 0;
    while (i < left.size() && j < right.size()) {
        if (left[i] < right[j]) i++;
        else if (left[i] > right[j]) j++;
        else {
            int value = left[i];
            long long p = 0, q = 0;
            while (i < left.size() && left[i] == value) i++, p++;
            while (j < right.size() && right[j] == value) j++, q++;
            total += p * q;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n), c(n), d(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    for (int& x : c) cin >> x;
    for (int& x : d) cin >> x;
    cout << countChoices(n, a, b, c, d) << '\n';
    return 0;
}
