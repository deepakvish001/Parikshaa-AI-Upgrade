#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    int drunk = n, empty_bottles = n;
    while (empty_bottles >= k) {
        empty_bottles = empty_bottles - k + 1;  // viz: swap
        drunk++;
    }
    cout << drunk << '\n';
    return 0;
}
