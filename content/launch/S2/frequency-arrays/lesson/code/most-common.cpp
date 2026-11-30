#include <bits/stdc++.h>
using namespace std;

const int MAXV = 100;   // values are 1..100

int main() {
    int n;
    cin >> n;
    vector<int> cnt(MAXV + 1, 0);
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        cnt[x]++;
    }
    // Most common value; on a tie the smallest value wins (we scan from small to big with strict >).
    int best = 1;
    for (int v = 2; v <= MAXV; v++)
        if (cnt[v] > cnt[best]) best = v;
    cout << best << " appears " << cnt[best] << " times\n";
    // Any value seen more than once?
    int dup = -1;
    for (int v = 1; v <= MAXV; v++)
        if (cnt[v] >= 2) { dup = v; break; }
    cout << "first repeated value " << dup << '\n';
    return 0;
}
