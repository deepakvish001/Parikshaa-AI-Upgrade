#include <bits/stdc++.h>
using namespace std;

// Bug: on every repeat it sets left = last[x] + 1, even when that old position is already to the
// left of the streak. Then left moves backwards and the streak takes in a song twice again.
int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    vector<int> a(n);
    for (auto& x : a)
        if (scanf("%d", &x) != 1) return 0;
    unordered_map<int, int> last;
    int left = 0, best = 0, start = 0;
    for (int right = 0; right < n; right++) {
        auto it = last.find(a[right]);
        if (it != last.end()) left = it->second + 1;
        last[a[right]] = right;
        if (right - left + 1 > best) {
            best = right - left + 1;
            start = left;
        }
    }
    printf("%d %d\n", best, start + 1);
    return 0;
}
