#include <bits/stdc++.h>
using namespace std;

vector<int> tmp;

// Sort a[lo..hi] and return the number of pairs i < j with a[i] > a[j] in it.
long long sortCount(vector<int>& a, int lo, int hi) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long long inv = sortCount(a, lo, mid) + sortCount(a, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) tmp[k++] = a[i++];
        else {
            inv += mid - i + 1;               // a[i..mid] are all bigger than a[j]
            tmp[k++] = a[j++];
        }
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (k = lo; k <= hi; k++) a[k] = tmp[k];
    return inv;
}

long long countInversions(vector<int> a) {   // takes a copy: the caller's array stays as it is
    tmp.assign(a.size(), 0);
    return sortCount(a, 0, (int)a.size() - 1);
}

long long brute(const vector<int>& a) {
    long long c = 0;
    for (size_t i = 0; i < a.size(); i++)
        for (size_t j = i + 1; j < a.size(); j++)
            if (a[i] > a[j]) c++;
    return c;
}

int main() {
    vector<vector<int>> tests = {{5, 3, 8, 1, 6, 2}, {1, 2, 3, 4}, {4, 3, 2, 1}, {2, 2, 1, 2}};
    for (auto& t : tests) cout << "merge = " << countInversions(t) << ", brute = " << brute(t) << "\n";
    vector<int> big(2000);
    long long x = 7;
    for (int& v : big) { x = (x * 1103515245 + 12345) % 2147483648LL; v = (int)(x % 1000); }
    cout << "n = 2000: merge = " << countInversions(big) << ", brute = " << brute(big) << "\n";
    return 0;
}
