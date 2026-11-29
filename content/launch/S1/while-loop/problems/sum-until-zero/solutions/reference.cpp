#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long x;
    long long total = 0;
    long long count = 0;
    cin >> x;                       // viz: read
    while (x != 0) {
        total += x;
        count++;                    // viz: add
        cin >> x;                   // viz: next
    }
    cout << total << " " << count << "\n";   // viz: print
    return 0;
}
