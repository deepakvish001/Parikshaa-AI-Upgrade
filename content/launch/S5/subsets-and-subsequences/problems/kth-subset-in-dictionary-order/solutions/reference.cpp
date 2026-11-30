#include <bits/stdc++.h>
using namespace std;

// Leap of faith: out gets the k-th list (in dictionary order) among the non-empty
// increasing lists made of the numbers lo..n.
// The lists that start with j number 2^(n - j): [j] alone, then j followed by a list from j+1..n.
// 2^(n - j) can be 2^59, so it is a long long shift: 1LL << (n - j), never 1 << (n - j).
void kthList(int lo, int n, long long k, vector<int>& out) {
    int j = lo;
    long long block = 1LL << (n - j);
    while (k > block) {
        k -= block;  // viz: skip
        j++;
        block = 1LL << (n - j);
    }
    out.push_back(j);  // viz: take
    // Inside the block of j, the first list is [j] alone (a prefix comes before its extensions).
    if (k == 1) {
        return;  // viz: stop
    }
    // Otherwise skip [j] and find list k - 1 among the lists made of j+1..n.
    kthList(j + 1, n, k - 1, out);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string res;
    while (t--) {
        int n;
        long long k;
        cin >> n >> k;
        vector<int> out;
        kthList(1, n, k, out);
        for (size_t p = 0; p < out.size(); p++) {
            if (p) res += ' ';
            res += to_string(out[p]);
        }
        res += '\n';
    }
    cout << res;
    return 0;
}
