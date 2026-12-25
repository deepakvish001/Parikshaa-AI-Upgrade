#include <bits/stdc++.h>
using namespace std;

// tags has n numbers. Return the number of ways modulo 1000000007.
int countWays(int n, const vector<int>& tags) {
    const int mod = 1000000007;
    vector<int> ways(2 * n + 2, 0);
    int start = n;
    ways[start] = 1;
    int total = 1;
    for (int tag : tags) {
        int stay = start + tag < (int)ways.size() ? ways[start + tag] : 0;
        start--;
        if (stay) ways[start + tag] = (int)((unsigned)ways[start + tag] + (unsigned)stay);
        total = (int)((unsigned)total + (unsigned)stay);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> tags(n);
    for (int& t : tags) cin >> t;
    cout << countWays(n, tags) << '\n';
    return 0;
}
