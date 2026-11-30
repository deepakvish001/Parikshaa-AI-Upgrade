#include <bits/stdc++.h>
using namespace std;

// Leap of faith: assume sumFrom(a, i + 1) already gives the sum of a[i+1..].
long long sumFrom(const vector<long long>& a, int i) {
    if (i == (int)a.size()) return 0;  // base case: nothing left to add
    return a[i] + sumFrom(a, i + 1);   // my item + the rest (trusted)
}

int main() {
    vector<long long> a = {7, 3, 9, 1};
    cout << sumFrom(a, 0) << "\n";
    vector<long long> empty;
    cout << sumFrom(empty, 0) << "\n";
    return 0;
}
