#include <bits/stdc++.h>
using namespace std;

// The same window maximum with the library deque and with a plain array deque.
// Each index enters once, so an array of n slots with head and tail is enough.

long long seed = 99;
int nextRand(int m) {
    seed = (seed * 1103515245 + 12345) % 2147483648LL;
    return (int)(seed % m);
}

long long withLibrary(const vector<int>& a, int k) {
    deque<int> dq;  // front() and back(), pop_front() and pop_back()
    long long sum = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() <= i - k) dq.pop_front();
        if (i >= k - 1) sum += a[dq.front()];
    }
    return sum;
}

long long withArray(const vector<int>& a, int k) {
    int n = a.size();
    vector<int> dq(n);
    int head = 0, tail = 0;  // the deque is dq[head .. tail-1]
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        while (tail > head && a[dq[tail - 1]] <= a[i]) tail--;  // pop back
        dq[tail++] = i;                                         // push back
        if (dq[head] <= i - k) head++;                          // pop front
        if (i >= k - 1) sum += a[dq[head]];
    }
    return sum;
}

int main() {
    int n = 1000000, k = 1000;
    vector<int> a(n);
    for (int& x : a) x = nextRand(1000000000);
    cout << "n = " << n << ", k = " << k << "\n";
    cout << "library deque: sum of window maxima = " << withLibrary(a, k) << "\n";
    cout << "array deque:   sum of window maxima = " << withArray(a, k) << "\n";
}
