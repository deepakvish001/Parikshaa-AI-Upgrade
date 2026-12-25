#include <bits/stdc++.h>
using namespace std;

static vector<int> keySize, lockSize;
static long long used = 0, limitQ = 0;

int ask(int i, int j) {
    if (++used > limitQ) {
        puts("Too many questions");
        exit(0);
    }
    int a = keySize[i - 1], b = lockSize[j - 1];
    return (a > b) - (a < b);
}

vector<int> matchKeys(int n, int m) {
    // TODO: your code here
    return vector<int>(n, 0);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    keySize.resize(n);
    lockSize.resize(m);
    for (int& x : keySize) cin >> x;
    for (int& x : lockSize) cin >> x;
    int bits = 32 - __builtin_clz(n);
    limitQ = 3LL * (n + m) * bits;
    vector<int> answer = matchKeys(n, m);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 == n ? '\n' : ' ');
    return 0;
}
