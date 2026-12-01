#include <bits/stdc++.h>
using namespace std;

// Correct answers, too slow: tries every start and grows a fresh set from it. When all n songs
// are different that is n * (n + 1) / 2, about 2 * 10^10 set operations.
int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    vector<int> a(n);
    for (auto& x : a)
        if (scanf("%d", &x) != 1) return 0;
    int best = 0, start = 0;
    for (int i = 0; i < n; i++) {
        unordered_set<int> seen;
        int j = i;
        while (j < n && !seen.count(a[j])) seen.insert(a[j++]);
        if (j - i > best) {
            best = j - i;
            start = i;
        }
    }
    printf("%d %d\n", best, start + 1);
    return 0;
}
