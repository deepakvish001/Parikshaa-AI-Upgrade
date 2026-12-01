#include <bits/stdc++.h>
using namespace std;

vector<int> tmp;   // one buffer for the whole sort, made once in main

string show(const vector<int>& a, int lo, int hi) {
    string s = "[";
    for (int i = lo; i <= hi; i++) s += (i > lo ? " " : "") + to_string(a[i]);
    return s + "]";
}

// Merge the sorted runs a[lo..mid] and a[mid+1..hi] through tmp.
void mergeRuns(vector<int>& a, int lo, int mid, int hi) {
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (k = lo; k <= hi; k++) a[k] = tmp[k];
}

void mergeSort(vector<int>& a, int lo, int hi) {
    if (lo >= hi) return;                     // 0 or 1 item: already sorted
    int mid = lo + (hi - lo) / 2;
    mergeSort(a, lo, mid);                    // trust: left half sorted
    mergeSort(a, mid + 1, hi);                // trust: right half sorted
    mergeRuns(a, lo, mid, hi);                // combine
    cout << "merge " << lo << ".." << hi << ": " << show(a, lo, hi) << "\n";
}

int main() {
    vector<int> a = {52, 17, 8, 33, 17, 90, 4, 61};
    tmp.assign(a.size(), 0);
    mergeSort(a, 0, (int)a.size() - 1);
    cout << "sorted: " << show(a, 0, (int)a.size() - 1) << "\n";
    return 0;
}
