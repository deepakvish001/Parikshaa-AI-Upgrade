#include <bits/stdc++.h>
using namespace std;

long long comparisons = 0;
int maxDepth = 0;
bool trace = false;

int lomuto(vector<int>& a, int lo, int hi) {
    int pivot = a[hi];                            // fixed pivot: the last item
    int i = lo;
    for (int j = lo; j < hi; j++) {
        comparisons++;
        if (a[j] < pivot) { swap(a[i], a[j]); i++; }
    }
    swap(a[i], a[hi]);
    return i;
}

void quickSort(vector<int>& a, int lo, int hi, int depth) {
    if (lo >= hi) return;                         // 0 or 1 item: sorted
    maxDepth = max(maxDepth, depth);
    int p = lomuto(a, lo, hi);                    // a[p] is now in its final place
    if (trace) {
        cout << string(2 * (depth - 1), ' ') << "sort " << lo << ".." << hi
             << ": pivot " << a[p] << " lands at " << p << "\n";
    }
    quickSort(a, lo, p - 1, depth + 1);           // trust: left part sorted
    quickSort(a, p + 1, hi, depth + 1);           // trust: right part sorted
}

unsigned long long seed = 2024;
int rnd(int m) {                                  // small fixed generator, same in C++ and Java
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % m);
}

void stats(const string& name, vector<int> a) {
    comparisons = 0; maxDepth = 0;
    quickSort(a, 0, (int)a.size() - 1, 1);
    cout << name << ": comparisons = " << comparisons << ", max depth = " << maxDepth
         << ", sorted = " << (is_sorted(a.begin(), a.end()) ? "yes" : "no") << "\n";
}

int main() {
    vector<int> a = {5, 1, 8, 3, 9, 2, 7, 4};
    trace = true;
    quickSort(a, 0, (int)a.size() - 1, 1);
    cout << "result:";
    for (int v : a) cout << " " << v;
    cout << "\n";
    trace = false;

    int n = 1000;
    vector<int> r(n), s(n);
    for (int k = 0; k < n; k++) { r[k] = rnd(1000000); s[k] = k; }
    stats("n = 1000 random", r);
    stats("n = 1000 sorted", s);
    return 0;
}
