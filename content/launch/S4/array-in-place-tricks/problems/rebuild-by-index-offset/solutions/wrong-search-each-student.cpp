#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: acts out the 2 weeks. occ[s] is the student in seat s. To move a
// student it first searches the whole row for the seat that student sits in. That is O(n)
// per student and O(n^2) in all: about 1.5 * 10^10 steps for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> occ(n), nxt(n);
    for (int s = 0; s < n; s++) occ[s] = s;   // week 0: student s sits in seat s
    for (int week = 0; week < 2; week++) {
        for (int st = 0; st < n; st++) {
            int s = 0;
            while (occ[s] != st) s++;          // where does student st sit now?
            nxt[a[s]] = st;                    // the chart moves seat s to seat a[s]
        }
        occ = nxt;
    }
    string out;
    for (int st = 0; st < n; st++) {
        int s = 0;
        while (occ[s] != st) s++;
        if (st) out += ' ';
        out += to_string(s);
    }
    out += '\n';
    cout << out;
    return 0;
}
