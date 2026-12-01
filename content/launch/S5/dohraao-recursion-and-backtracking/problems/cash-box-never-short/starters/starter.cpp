#include <bits/stdc++.h>
using namespace std;

vector<int> firstOrder;  // fill it with the first good list in dictionary order

// Return the number of different lists of amounts that never make the box short.
long long countOrders(const vector<int>& a, int c) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    int n, c;
    cin >> n >> c;
    vector<int> a(n);
    for (auto& v : a) cin >> v;
    long long count = countOrders(a, c);
    cout << count << '\n';
    if (count > 0) {
        for (int i = 0; i < n; i++) cout << firstOrder[i] << (i + 1 < n ? ' ' : '\n');
    }
    return 0;
}
