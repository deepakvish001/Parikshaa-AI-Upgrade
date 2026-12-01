#include <bits/stdc++.h>
using namespace std;

// Worked example 3: subsets + quickselect. List the sums of all 2^n
// subsets with pick/skip, then find the k-th smallest sum (k from 1).
vector<long long> sums;

void allSums(const vector<int>& a, int i, long long sum) {
    if (i == (int)a.size()) { sums.push_back(sum); return; }
    allSums(a, i + 1, sum + a[i]);   // pick a[i]
    allSums(a, i + 1, sum);          // skip a[i]
}

unsigned long long seed = 12345;
int nextRand(int bound) {            // a tiny fixed generator, same in Java
    seed = (seed * 1103515245ULL + 12345ULL) % 2147483648ULL;
    return (int)(seed % bound);
}

long long quickselect(vector<long long>& v, int k) {   // k-th smallest, k from 1
    int lo = 0, hi = (int)v.size() - 1, want = k - 1;
    while (true) {
        long long p = v[lo + nextRand(hi - lo + 1)];
        int lt = lo, i = lo, gt = hi;                    // three-way split
        while (i <= gt) {
            if (v[i] < p) swap(v[lt++], v[i++]);
            else if (v[i] > p) swap(v[i], v[gt--]);
            else i++;
        }
        if (want < lt) hi = lt - 1;                      // keep the left side
        else if (want > gt) lo = gt + 1;                 // keep the right side
        else return p;                                   // inside the equal block
    }
}

long long kth(const vector<int>& a, int k) {
    sums.clear();
    allSums(a, 0, 0);
    return quickselect(sums, k);
}

int main() {
    vector<int> small = {4, 1, 6};
    cout << "small: 3rd smallest sum " << kth(small, 3) << "\n";
    vector<int> a;
    for (int i = 0; i < 16; i++) a.push_back((i * 53 + 17) % 97 + 1);
    int total = 1 << a.size();
    cout << "16 items: " << total << " sums\n";
    cout << "k = 1: " << kth(a, 1) << "\n";
    cout << "k = 1000: " << kth(a, 1000) << "\n";
    cout << "median, k = " << total / 2 << ": " << kth(a, total / 2) << "\n";
    cout << "k = " << total << ": " << kth(a, total) << "\n";
    return 0;
}
