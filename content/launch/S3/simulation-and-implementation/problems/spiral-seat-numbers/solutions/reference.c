#include <stdio.h>
#include <stdlib.h>

typedef long long ll;
static ll n, m;

static ll mn(ll a, ll b) { return a < b ? a : b; }
static ll before(ll d) { return n * m - (n - 2 * d) * (m - 2 * d); }

int main(void) {
    int q;
    if (scanf("%lld %lld %d", &n, &m, &q) != 3) return 0;
    char *out = malloc((size_t)q * 48 + 16);
    size_t len = 0;
    char kind[4];
    for (int i = 0; i < q; i++) {
        if (scanf("%3s", kind) != 1) return 0;
        if (kind[0] == 'P') {
            ll r, c, off;
            if (scanf("%lld %lld", &r, &c) != 2) return 0;
            ll d = mn(mn(r - 1, c - 1), mn(n - r, m - c));
            ll h = n - 2 * d, w = m - 2 * d, top = d + 1, left = d + 1, bottom = n - d, right = m - d;
            if (r == top) off = c - left;
            else if (c == right) off = (w - 1) + (r - top);
            else if (r == bottom) off = (w - 1) + (h - 1) + (right - c);
            else off = 2 * (w - 1) + (h - 1) + (bottom - r);
            len += sprintf(out + len, "%lld\n", before(d) + off + 1);
        } else {
            ll k;
            if (scanf("%lld", &k) != 1) return 0;
            ll lo = 0, hi = (mn(n, m) - 1) / 2;
            while (lo < hi) {
                ll mid = (lo + hi + 1) / 2;
                if (before(mid) < k) lo = mid;
                else hi = mid - 1;
            }
            ll d = lo, o = k - 1 - before(d);
            ll h = n - 2 * d, w = m - 2 * d, top = d + 1, left = d + 1, bottom = n - d, right = m - d, rr, cc;
            if (o <= w - 1) { rr = top; cc = left + o; }
            else if (o <= (w - 1) + (h - 1)) { rr = top + o - (w - 1); cc = right; }
            else if (o <= 2 * (w - 1) + (h - 1)) { rr = bottom; cc = right - (o - (w - 1) - (h - 1)); }
            else { rr = bottom - (o - 2 * (w - 1) - (h - 1)); cc = left; }
            len += sprintf(out + len, "%lld %lld\n", rr, cc);
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
