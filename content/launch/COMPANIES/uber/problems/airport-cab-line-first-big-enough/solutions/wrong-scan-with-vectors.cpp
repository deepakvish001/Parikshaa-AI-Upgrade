#include <cstdio>
#include <vector>
#include <algorithm>
#include <immintrin.h>
using namespace std;

// First index with s[i] >= x, or m. Eight seats are compared at once, 32 in each round.
__attribute__((target("avx2"), optimize("O3"))) size_t first(const int* s, size_t m, int x) {
    size_t i = 0;
    __m256i low = _mm256_set1_epi32(x - 1);
    while (i + 32 <= m) {
        __m256i hit = _mm256_setzero_si256();
        for (int j = 0; j < 4; j++) {
            __m256i part = _mm256_loadu_si256(reinterpret_cast<const __m256i*>(s + i + 8 * j));
            hit = _mm256_or_si256(hit, _mm256_cmpgt_epi32(part, low));
        }
        if (!_mm256_testz_si256(hit, hit)) break;
        i += 32;
    }
    while (i < m && s[i] < x) i++;
    return i;
}

int main() {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    vector<int> seats, id;
    for (int i = 1, v; i <= n; i++) {
        if (scanf("%d", &v) != 1) return 0;
        seats.push_back(v);
        id.push_back(i);
    }
    int number = n;
    while (q--) {
        char kind;
        int x;
        if (scanf(" %c %d", &kind, &x) != 2) return 0;
        if (kind == 'J') {
            seats.push_back(x);
            id.push_back(++number);
        } else if (kind == 'L') {
            auto it = find(id.begin(), id.end(), x);
            if (it != id.end()) {
                seats.erase(seats.begin() + (it - id.begin()));
                id.erase(it);
            }
        } else {
            size_t i = first(seats.data(), seats.size(), x);
            if (i == seats.size()) {
                puts("-1");
                continue;
            }
            int cab = id[i], value = seats[i];
            printf("%d %d\n", cab, static_cast<int>(i));
            seats.erase(seats.begin() + i);
            id.erase(id.begin() + i);
            seats.push_back(value);
            id.push_back(cab);
        }
    }
}
