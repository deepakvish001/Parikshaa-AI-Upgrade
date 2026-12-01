#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);   // a[i] = the ward of trip i + 1, in 1..n
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: count the trips of every ward 1..n and print the n counts on 1 line
    cout << '\n';
    return 0;
}
