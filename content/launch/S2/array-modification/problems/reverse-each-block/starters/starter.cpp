#include <bits/stdc++.h>
using namespace std;

// Reverse the boxes a[left..right] in place: swap the two ends and walk inwards.
void reverseRange(vector<int>& a, int left, int right) {
    // TODO: your code here
}

// Reverse every block of k boxes of a, in place. The last block may be shorter
// and must be reversed too. Tip: call reverseRange once per block.
void reverseBlocks(vector<int>& a, int k) {
    // TODO: your code here
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    reverseBlocks(a, k);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
