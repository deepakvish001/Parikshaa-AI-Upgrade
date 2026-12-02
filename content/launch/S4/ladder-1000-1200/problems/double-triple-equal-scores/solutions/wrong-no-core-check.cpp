#include <bits/stdc++.h>
using namespace std;

// Mistake: counts the boosters from the largest powers of 2 and 3, but never checks that the
// scores have the same core. For 4 6 7 it prints a count, although 7 can never match 4.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> two(n), three(n);
    for (int i = 0; i < n; i++) {
        long long v;
        cin >> v;
        while (v % 2 == 0) { v /= 2; two[i]++; }
        while (v % 3 == 0) { v /= 3; three[i]++; }
    }
    int big2 = *max_element(two.begin(), two.end());
    int big3 = *max_element(three.begin(), three.end());
    long long runs = 0;
    for (int i = 0; i < n; i++) runs += (big2 - two[i]) + (big3 - three[i]);
    cout << runs << "\n";
    return 0;
}
