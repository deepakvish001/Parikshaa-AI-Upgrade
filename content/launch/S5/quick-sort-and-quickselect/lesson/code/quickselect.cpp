#include <bits/stdc++.h>
using namespace std;

long long comparisons = 0;
bool trace = false;

unsigned long long seed = 4;
int rnd(int m) {                                  // small fixed generator, same in C++ and Java
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % m);
}

int partitionRandom(vector<int>& a, int lo, int hi) {
    swap(a[lo + rnd(hi - lo + 1)], a[hi]);        // random pivot, moved to the end
    int pivot = a[hi];
    int i = lo;
    for (int j = lo; j < hi; j++) {
        comparisons++;
        if (a[j] < pivot) { swap(a[i], a[j]); i++; }
    }
    swap(a[i], a[hi]);
    return i;
}

// The value that would sit at index k (0-based) if a were sorted. a is reordered.
int quickSelect(vector<int>& a, int k) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo < hi) {
        int p = partitionRandom(a, lo, hi);
        if (trace) {
            cout << "range " << lo << ".." << hi << ": pivot " << a[p] << " lands at " << p;
            if (p == k) cout << ", found\n";
            else cout << (k < p ? ", go left\n" : ", go right\n");
        }
        if (p == k) return a[p];
        if (k < p) hi = p - 1;                    // only one side is kept
        else lo = p + 1;
    }
    if (trace) cout << "range " << lo << ".." << hi << ": one item left\n";
    return a[k];
}

int main() {
    vector<int> a = {9, 4, 7, 1, 8, 2, 6, 3, 5};
    trace = true;
    int fourth = quickSelect(a, 3);
    cout << "4th smallest = " << fourth << "\n";
    trace = false;

    int n = 100000;
    vector<int> big(n);
    for (int& x : big) x = rnd(1000000000);
    vector<int> sorted_big = big;
    sort(sorted_big.begin(), sorted_big.end());
    for (int k : {1, 50000, 100000}) {
        vector<int> b = big;
        comparisons = 0;
        int v = quickSelect(b, k - 1);
        cout << "k = " << k << ": " << v << (v == sorted_big[k - 1] ? " (sort agrees)" : " (WRONG)")
             << ", comparisons = " << comparisons << "\n";
    }
    return 0;
}
