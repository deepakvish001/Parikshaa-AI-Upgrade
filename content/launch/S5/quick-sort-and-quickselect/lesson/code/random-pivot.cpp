#include <bits/stdc++.h>
using namespace std;

long long comparisons = 0;
bool useRandom = false;

unsigned long long seed = 99;
int rnd(int m) {                                  // small fixed generator, same in C++ and Java
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % m);
}

int partitionAt(vector<int>& a, int lo, int hi) {
    if (useRandom) swap(a[lo + rnd(hi - lo + 1)], a[hi]);   // random item becomes the pivot
    int pivot = a[hi];
    int i = lo;
    for (int j = lo; j < hi; j++) {
        comparisons++;
        if (a[j] < pivot) { swap(a[i], a[j]); i++; }
    }
    swap(a[i], a[hi]);
    return i;
}

void quickSort(vector<int>& a, int lo, int hi) {  // smaller part by recursion, bigger by loop
    while (lo < hi) {
        int p = partitionAt(a, lo, hi);
        if (p - lo < hi - p) { quickSort(a, lo, p - 1); lo = p + 1; }
        else { quickSort(a, p + 1, hi); hi = p - 1; }
    }
}

long long count(vector<int> a, bool randomPivot) {
    comparisons = 0; useRandom = randomPivot;
    quickSort(a, 0, (int)a.size() - 1);
    return comparisons;
}

int main() {
    int n = 1000;
    vector<int> rnd_in(n), sorted_in(n), equal_in(n, 7);
    for (int k = 0; k < n; k++) { rnd_in[k] = rnd(1000000); sorted_in[k] = k; }
    cout << "n = 1000         fixed pivot   random pivot\n";
    cout << "random input:    " << setw(11) << count(rnd_in, false) << setw(15) << count(rnd_in, true) << "\n";
    cout << "sorted input:    " << setw(11) << count(sorted_in, false) << setw(15) << count(sorted_in, true) << "\n";
    cout << "all items equal: " << setw(11) << count(equal_in, false) << setw(15) << count(equal_in, true) << "\n";
    cout << "n log2 n is about 9966, n(n-1)/2 = 499500\n";
    return 0;
}
