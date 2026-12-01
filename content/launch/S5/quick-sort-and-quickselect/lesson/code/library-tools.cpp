#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> a = {41, 7, 93, 18, 66, 25, 7, 80, 52, 34, 12};
    int n = a.size();

    // nth_element: average O(n). After it, b[k] is the k-th smallest (0-based),
    // smaller-or-equal items are before it, bigger-or-equal after it, in no order.
    vector<int> b = a;
    nth_element(b.begin(), b.begin() + n / 2, b.end());
    cout << "median (6th smallest) = " << b[n / 2] << "\n";

    vector<int> c = a;
    nth_element(c.begin(), c.begin() + 2, c.end());   // the 3 smallest move to the front
    sort(c.begin(), c.begin() + 3);                     // sort only those 3
    cout << "3 smallest: " << c[0] << " " << c[1] << " " << c[2] << "\n";

    // A random generator seeded from the clock: a hacker cannot guess it.
    mt19937 rng((unsigned) chrono::steady_clock::now().time_since_epoch().count());
    vector<int> d = a;
    shuffle(d.begin(), d.end(), rng);                   // optional in C++: sort is introsort
    sort(d.begin(), d.end());                           // O(n log n) worst case
    cout << "sorted:";
    for (int x : d) cout << " " << x;
    cout << "\n";
    return 0;
}
