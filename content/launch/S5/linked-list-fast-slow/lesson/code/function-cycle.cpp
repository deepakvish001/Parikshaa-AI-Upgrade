#include <bits/stdc++.h>
using namespace std;

// No list at all: the "next" of x is f(x). Values stay in 0..33, so the sequence must repeat.
int f(int x) { return (x * x + 1) % 34; }

int main() {
    int x0 = 4;
    cout << "sequence:";
    int x = x0;
    for (int i = 0; i < 12; i++) { cout << " " << x; x = f(x); }
    cout << " ...\n";

    // Phase 1: slow = f(slow), fast = f(f(fast)) until they are equal.
    int slow = f(x0), fast = f(f(x0));
    while (slow != fast) { slow = f(slow); fast = f(f(fast)); }
    // Phase 2: restart one from x0, move both by one. They meet at the first repeated value.
    int mu = 0;
    slow = x0;
    while (slow != fast) { slow = f(slow); fast = f(fast); mu++; }
    // Phase 3: count the cycle.
    int lambda = 1;
    for (int y = f(slow); y != slow; y = f(y)) lambda++;
    cout << "tail length mu = " << mu << ", cycle starts at value " << slow
         << ", cycle length lambda = " << lambda << "\n";

    // Same idea on an array: n + 1 numbers, each in 1..n, read i -> a[i]. The cycle start is the repeated number.
    vector<int> a = {2, 6, 4, 1, 3, 1, 5};
    int s = a[0], t = a[a[0]];
    while (s != t) { s = a[s]; t = a[a[t]]; }
    s = 0;
    while (s != t) { s = a[s]; t = a[t]; }
    cout << "repeated number in {2, 6, 4, 1, 3, 1, 5}: " << s << "\n";
    return 0;
}
