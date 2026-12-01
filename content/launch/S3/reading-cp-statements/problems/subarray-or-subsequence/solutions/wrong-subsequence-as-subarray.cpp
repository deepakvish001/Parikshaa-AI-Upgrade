#include <bits/stdc++.h>
using namespace std;

// Bug: reads "subsequence" as "a run of codes next to each other", the same thing as a
// subarray. Its subsequence test finds b_1 and then wants b_2, ..., b_m right after it,
// so it never prints SUBSEQUENCE: for a = 5 8 2 9 2 7 and b = 5 9 7 it prints NEITHER.
bool contiguousFrom(const vector<int>& a, const vector<int>& b, int i) {
    for (int k = 0; k < (int)b.size(); k++)
        if (i + k >= (int)a.size() || a[i + k] != b[k]) return false;
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<int> a(n), b(m);
        for (auto& x : a) cin >> x;
        for (auto& x : b) cin >> x;
        bool isSub = false;
        for (int i = 0; i + m <= n; i++)
            if (contiguousFrom(a, b, i)) isSub = true;
        bool isSeq = false;
        for (int i = 0; i < n; i++)
            if (a[i] == b[0] && contiguousFrom(a, b, i)) isSeq = true;
        out += isSub ? "SUBARRAY\n" : (isSeq ? "SUBSEQUENCE\n" : "NEITHER\n");
    }
    cout << out;
    return 0;
}
