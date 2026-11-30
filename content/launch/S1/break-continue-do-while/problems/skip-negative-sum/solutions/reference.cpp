#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                        // viz: read
    long long total = 0;
    int count = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;                                    // viz: take
        if (x < 0) {
            continue;                                // viz: skip
        }
        total += x;
        count++;                                     // viz: add
    }
    cout << total << " " << count << "\n";           // viz: print
    return 0;
}
