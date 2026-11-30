#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long L;
    int n;
    cin >> L >> n;                           // viz: read
    int count = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;                            // viz: look
        if (total + x > L) {
            break;                           // viz: stop
        }
        total += x;
        count++;                             // viz: add
    }
    cout << count << " " << total << "\n";   // viz: print
    return 0;
}
