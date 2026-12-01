#include <bits/stdc++.h>
using namespace std;

long long steps = 0;

unsigned long long seed = 11;
int rnd(int m) {                                  // small fixed generator, same in C++ and Java
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % m);
}

// Three-way select: put the value of sorted index idx at a[idx],
// everything smaller before it and everything bigger after it. No recursion.
int select3(vector<int>& a, int idx) {
    int lo = 0, hi = (int)a.size() - 1;
    while (true) {
        int v = a[lo + rnd(hi - lo + 1)];
        int lt = lo, i = lo, gt = hi;
        while (i <= gt) {                         // Dutch national flag around v
            steps++;
            if (a[i] < v) swap(a[lt++], a[i++]);
            else if (a[i] > v) swap(a[i], a[gt--]);
            else i++;
        }
        if (idx < lt) hi = lt - 1;                // answer is among the smaller items
        else if (idx > gt) lo = gt + 1;           // answer is among the bigger items
        else return v;                            // idx falls in the block equal to v
    }
}

int main() {
    vector<int> marks = {7, 9, 4, 9, 6, 7, 10, 3, 7, 9, 5, 8, 7, 2, 9, 6};
    int n = marks.size(), k = 5;
    int cut = select3(marks, n - k);              // the k-th largest sits at index n - k
    vector<int> top(marks.begin() + (n - k), marks.end());
    sort(top.rbegin(), top.rend());               // sort only the k winners, for display
    cout << "5th largest mark = " << cut << "\ntop 5:";
    for (int x : top) cout << " " << x;
    cout << "\n";

    int N = 200000;
    vector<int> big(N);
    for (int& x : big) x = rnd(100);              // only 100 different values
    vector<int> s = big;
    sort(s.begin(), s.end());
    for (int kk : {1, 1000, 200000}) {
        vector<int> b = big;
        steps = 0;
        int v = select3(b, N - kk);
        cout << "k = " << kk << ": " << v << (v == s[N - kk] ? " (sort agrees)" : " (WRONG)")
             << ", steps = " << steps << "\n";
    }
    return 0;
}
