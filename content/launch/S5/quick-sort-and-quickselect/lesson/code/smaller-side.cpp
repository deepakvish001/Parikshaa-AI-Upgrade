#include <bits/stdc++.h>
using namespace std;

long long comparisons = 0;
int maxDepth = 0;

int lomuto(vector<int>& a, int lo, int hi) {
    int pivot = a[hi];                            // still the fixed last-item pivot
    int i = lo;
    for (int j = lo; j < hi; j++) {
        comparisons++;
        if (a[j] < pivot) { swap(a[i], a[j]); i++; }
    }
    swap(a[i], a[hi]);
    return i;
}

// Recurse only into the smaller part; the loop handles the bigger part.
// Each call gets at most half of its range, so the depth is at most about log2 n.
void quickSortLoop(vector<int>& a, int lo, int hi, int depth) {
    if (lo >= hi) return;
    maxDepth = max(maxDepth, depth);
    while (lo < hi) {
        int p = lomuto(a, lo, hi);
        if (p - lo < hi - p) {
            quickSortLoop(a, lo, p - 1, depth + 1);   // smaller part: recurse
            lo = p + 1;                               // bigger part: loop again
        } else {
            quickSortLoop(a, p + 1, hi, depth + 1);
            hi = p - 1;
        }
    }
}

unsigned long long seed = 7;
int rnd(int m) {                                  // small fixed generator, same in C++ and Java
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % m);
}

void run(const string& name, vector<int> a) {
    comparisons = 0; maxDepth = 0;
    quickSortLoop(a, 0, (int)a.size() - 1, 1);
    cout << name << ": comparisons = " << comparisons << ", max depth = " << maxDepth
         << ", sorted = " << (is_sorted(a.begin(), a.end()) ? "yes" : "no") << "\n";
}

int main() {
    int n = 10000;
    vector<int> r(n), s(n);
    for (int k = 0; k < n; k++) { r[k] = rnd(1000000); s[k] = k; }
    run("n = 10000 random", r);
    run("n = 10000 sorted", s);
    return 0;
}
