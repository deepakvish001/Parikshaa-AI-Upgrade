#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k, q;
    scanf("%d %d %d", &n, &k, &q);
    vector<long long> score(n);
    for (int i = 0; i < n; i++) {
        if (i < k) scanf("%lld", &score[i]);
        else score[i] = score[i - k];
    }
    vector<long long> board = score;
    while (q--) {
        int kind, l, r;
        scanf("%d %d %d", &kind, &l, &r);
        l--;
        long long *s = score.data(), *b = board.data();
        if (kind == 1) {
            long long v;
            scanf("%lld", &v);
            for (int i = l; i < r; i++) {
                s[i] += v;
                b[i] = max(b[i], s[i]);
            }
        } else if (kind == 2) {
            for (int i = l; i < r; i++) b[i] = s[i];
        } else {
            long long top = b[l];
            for (int i = l; i < r; i++) top = max(top, b[i]);
            printf("%lld\n", top);
        }
    }
    return 0;
}
