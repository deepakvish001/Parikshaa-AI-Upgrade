#include <bits/stdc++.h>
using namespace std;

// Return the number of sets of boxes with total price k, modulo 1000000007.
int countBills(int n, int k, const vector<int>& p) {
    vector<int> ways(k + 1, 0);
    ways[0] = 1;
    int top = 0;
    for (int x : p) {
        for (int s = min(k, top + x); s >= max(x, 1); s--) {
            ways[s] = (ways[s] + ways[s - x]) % 1000000007;
        }
        top = min(k, top + x);  // viz: box
    }
    return ways[k];
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> p(n);
    for (int& x : p) cin >> x;
    cout << countBills(n, k, p) << '\n';
    return 0;
}
