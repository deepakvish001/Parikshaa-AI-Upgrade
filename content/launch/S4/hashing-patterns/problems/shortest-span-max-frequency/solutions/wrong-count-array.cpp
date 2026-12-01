#include <bits/stdc++.h>
using namespace std;

// Mistake: uses plain arrays of size 100001 indexed by the code, as if codes were small.
// Codes go up to 10^9, so a[i] indexes far outside the arrays: undefined behaviour.
int cntArr[100001], firstArr[100001], lastArr[100001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    memset(firstArr, -1, sizeof firstArr);
    for (int i = 0; i < n; i++) {
        int x = a[i];
        if (firstArr[x] < 0) firstArr[x] = i;
        lastArr[x] = i;
        cntArr[x]++;
    }
    int top = 0;
    for (int i = 0; i < n; i++) top = std::max(top, cntArr[a[i]]);
    int bestLen = n + 1, bestStart = 0;
    for (int i = 0; i < n; i++) {
        int x = a[i];
        if (firstArr[x] == i && cntArr[x] == top) {
            int length = lastArr[x] - firstArr[x] + 1;
            if (length < bestLen) { bestLen = length; bestStart = i + 1; }
        }
    }
    cout << bestLen << " " << bestStart << "\n";
    return 0;
}
