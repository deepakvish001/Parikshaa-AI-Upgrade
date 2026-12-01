#include <bits/stdc++.h>
using namespace std;

long long steps = 0;

unsigned long long seed = 5;
int rnd(int m) {                                  // small fixed generator, same in C++ and Java
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % m);
}

// Dutch national flag. Invariant while i <= gt:
//   a[lo..lt-1] < v,  a[lt..i-1] == v,  a[i..gt] not seen yet,  a[gt+1..hi] > v.
pair<int, int> threeWay(vector<int>& a, int lo, int hi, int v) {
    int lt = lo, i = lo, gt = hi;
    while (i <= gt) {
        steps++;
        if (a[i] < v) swap(a[lt++], a[i++]);
        else if (a[i] > v) swap(a[i], a[gt--]);   // do not move i: the new a[i] is unseen
        else i++;
    }
    return {lt, gt};                              // a[lt..gt] all equal v: done for good
}

void quickSort3(vector<int>& a, int lo, int hi) {
    while (lo < hi) {
        int v = a[lo + rnd(hi - lo + 1)];
        auto [lt, gt] = threeWay(a, lo, hi, v);
        if (lt - lo < hi - gt) { quickSort3(a, lo, lt - 1); lo = gt + 1; }
        else { quickSort3(a, gt + 1, hi); hi = lt - 1; }
    }
}

int main() {
    vector<int> a = {4, 9, 4, 1, 4, 7, 2, 4};
    auto [lt, gt] = threeWay(a, 0, (int)a.size() - 1, 4);
    cout << "split around 4:";
    for (int x : a) cout << " " << x;
    cout << "\nless: 0.." << lt - 1 << ", equal: " << lt << ".." << gt << ", greater: " << gt + 1 << ".." << a.size() - 1 << "\n";

    vector<int> same(1000, 7);
    steps = 0;
    quickSort3(same, 0, 999);
    cout << "n = 1000, all equal: three-way steps = " << steps << "\n";

    vector<int> few(1000);
    for (int& x : few) x = rnd(10);               // only the values 0..9
    steps = 0;
    quickSort3(few, 0, 999);
    cout << "n = 1000, values 0..9: three-way steps = " << steps
         << ", sorted = " << (is_sorted(few.begin(), few.end()) ? "yes" : "no") << "\n";
    return 0;
}
