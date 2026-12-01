#include <bits/stdc++.h>
using namespace std;

// Write the sum of all values into total and the count of even values into evens.
// Both are references (&), so what you write here reaches main.
void stats(const vector<long long>& a, long long& total, int& evens) {
    // TODO: your code here
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long total = 0;
    int evens = 0;
    stats(a, total, evens);
    cout << total << ' ' << evens << '\n';
    return 0;
}
