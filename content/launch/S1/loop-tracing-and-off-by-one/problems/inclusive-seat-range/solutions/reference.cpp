#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int f, l;
    cin >> f >> l;
    int count = 0;
    long long total = 0;                     // viz: start
    for (int i = f; i <= l; i++) {           // seats f, f + 1, ..., l (both ends included)
        count++;
        total += i;                          // viz: add
    }
    cout << count << " " << total << "\n";   // viz: done
    return 0;
}
