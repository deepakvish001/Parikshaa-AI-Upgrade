#include <bits/stdc++.h>
using namespace std;

// Return the number of search trees on n books, modulo 1000000007.
int countShapes(int n) {
    const long long M = 1000000007LL;
    vector<long long> ways(n + 1, 0);
    ways[0] = 1;
    for (int size = 1; size <= n; size++) {
        long long total = 0;
        for (int l = 0; l < size; l++) total = (total + (long long)(int)((unsigned)ways[l] * (unsigned)ways[size - 1 - l])) % M;
        ways[size] = total;  // viz: size
    }
    return (int)ways[n];
}

int main() {
    int n;
    cin >> n;
    cout << countShapes(n) << '\n';
    return 0;
}
