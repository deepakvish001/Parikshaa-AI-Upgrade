#include <bits/stdc++.h>
using namespace std;

// Total of a[i], a[i + 1], ..., a[n - 1]. The array goes by reference: no copy per call.
long long sumFrom(const vector<long long>& a, int i) {
    // Base case: i == n means nothing is left, and an empty part adds 0.
    if (i == (int)a.size()) {
        return 0;  // viz: base
    }
    // Leap of faith: sumFrom(a, i + 1) is the total of a[i + 1 ..]. Add a[i] to it.
    long long rest = sumFrom(a, i + 1);  // viz: back
    return a[i] + rest;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long answer = sumFrom(a, 0);
    string out = to_string(answer);  // viz: print
    out += '\n';
    cout << out;
    return 0;
}
