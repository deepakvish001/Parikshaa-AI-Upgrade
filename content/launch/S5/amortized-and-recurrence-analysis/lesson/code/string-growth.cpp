#include <bits/stdc++.h>
using namespace std;

// Build a text of n = 1000 characters, one character at a time, and count copied characters.
// We simulate each growth rule so the numbers are exact and the same in C++ and Java.
long long grow(long long n, long long startCap, int rule) {
    long long cap = startCap, size = 0, copies = 0;
    for (long long i = 0; i < n; i++) {
        if (rule == 0) { copies += size; size++; continue; }  // s = s + c: a new string every time
        if (size == cap) {
            copies += size;
            cap = (rule == 1) ? cap * 2 : cap + cap / 2;         // 1: doubling, 2: about 1.5x
        }
        size++;
    }
    return copies;
}

int main() {
    const long long n = 1000;
    printf("s = s + c (new copy each time): %lld\n", grow(n, 0, 0));
    printf("doubling (s += c, from 1):      %lld\n", grow(n, 1, 1));
    printf("1.5x (list growth, from 10):    %lld\n", grow(n, 10, 2));
    printf("reserve(n) first:               %lld\n", grow(n, n, 1));

    // The real library calls: reserve once, then += never moves the text.
    string s;
    s.reserve(n);
    for (int i = 0; i < n; i++) s += char('a' + i % 26);
    vector<int> v;
    v.reserve(n);
    for (int i = 0; i < n; i++) v.push_back(i);
    printf("built: length %zu, last char %c, list size %zu\n", s.size(), s.back(), v.size());
    return 0;
}
