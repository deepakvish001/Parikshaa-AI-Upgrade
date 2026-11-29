#include <bits/stdc++.h>
using namespace std;

// Reverse only the first k boxes of a, in place. The boxes from k on stay where they are.
// a is a reference (&) to main's vector: change it, return nothing.
void reverseFirstK(vector<int>& a, int k) {
    // TODO: your code here
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    reverseFirstK(a, k);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
