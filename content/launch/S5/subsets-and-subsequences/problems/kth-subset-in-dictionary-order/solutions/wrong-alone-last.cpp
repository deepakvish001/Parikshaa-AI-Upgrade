#include <bits/stdc++.h>
using namespace std;

// Wrong: puts the list [j] alone at the END of its block, as if [1, 2] came before [1].
// In dictionary order a prefix comes first, so inside every block the answers are shifted.
void kthList(int lo, int n, long long k, vector<int>& out) {
    int j = lo;
    long long block = 1LL << (n - j);
    while (k > block) {
        k -= block;
        j++;
        block = 1LL << (n - j);
    }
    out.push_back(j);
    if (k == block) return;          // [j] alone, taken as the last list of the block
    kthList(j + 1, n, k, out);       // the lists j, x, ... come first
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long k;
        cin >> n >> k;
        vector<int> out;
        kthList(1, n, k, out);
        for (size_t p = 0; p < out.size(); p++) cout << (p ? " " : "") << out[p];
        cout << '\n';
    }
    return 0;
}
