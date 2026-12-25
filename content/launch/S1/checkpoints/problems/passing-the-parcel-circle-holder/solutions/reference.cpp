#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, s, k;
    cin >> n >> s >> k;
    long long start = s - 1;  // viz: zero
    long long moved = start + k;  // viz: move
    long long rest = moved % n;  // viz: wrap
    long long seat = rest + 1;  // viz: back
    cout << seat << '\n';
    return 0;
}
