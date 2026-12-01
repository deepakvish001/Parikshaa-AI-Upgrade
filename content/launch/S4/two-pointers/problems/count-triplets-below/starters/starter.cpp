#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> t(n);   // t[0..n-1], the time of each question
    for (auto &v : t) cin >> v;
    long long count = 0;
    // TODO: count the sets of 3 different questions whose total time is less than x
    cout << count << "\n";
    return 0;
}
