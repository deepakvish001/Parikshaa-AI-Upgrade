#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), y(n);   // the posts
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    // TODO: count the different wire directions over all pairs of posts
    long long count = 0;
    cout << count << "\n";
    return 0;
}
