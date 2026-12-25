#include <bits/stdc++.h>
using namespace std;

// a[j], b[j] are the coolies of chat j+1. Return the n answers.
vector<int> enoughAt(int n, int k, const vector<int>& a, const vector<int>& b) {
    if (k == 1) return vector<int>(n, 0);
    int words = (n + 63) / 64, width = 1;
    while ((1 << width) <= n) width++;
    int start = (1 << width) - min(k, n);
    vector<uint64_t> know((size_t)n * words, 0), planes((size_t)words * width, 0), waiting(words, ~0ULL);
    for (int i = 0; i < n; i++) know[(size_t)i * words + i / 64] |= 1ULL << (i % 64);
    for (int w = 0; w < words; w++)
        for (int p = 0; p < width; p++)
            if (start >> p & 1) planes[(size_t)w * width + p] = ~0ULL;
    vector<int> answer(n, -1);
    for (int j = 0; j < (int)a.size(); j++) {
        uint64_t* u = &know[(size_t)(a[j] - 1) * words];
        uint64_t* v = &know[(size_t)(b[j] - 1) * words];
        for (int w = 0; w < words; w++) {
            uint64_t both = u[w] | v[w];
            uint64_t fresh[2] = {both ^ u[w], both ^ v[w]};
            u[w] = v[w] = both;
            uint64_t* plane = &planes[(size_t)w * width];
            for (uint64_t carry : fresh) {
                for (int p = 0; carry && p < width; p++) {
                    uint64_t old = plane[p];
                    plane[p] = old ^ carry;
                    carry &= old;
                }
                uint64_t done = carry & waiting[w];  // viz: chat
                waiting[w] ^= done;
                while (done) {
                    answer[w * 64 + __builtin_ctzll(done)] = j + 1;
                    done &= done - 1;
                }
            }
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> a(m), b(m);
    for (int j = 0; j < m; j++) cin >> a[j] >> b[j];
    for (int x : enoughAt(n, k, a, b)) cout << x << ' ';
    cout << '\n';
    return 0;
}
