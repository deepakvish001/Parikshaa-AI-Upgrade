#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, k;
    cin >> a >> b >> k;                                    // viz: read
    long long count = 0;
    long long last = 0;
    for (long long i = a; i < b; i += k) {                 // long long: i + k can pass 2^31 - 1
        count = count + 1;
        last = i;                                          // viz: body
    }
    if (count == 0) {
        cout << 0 << " NONE\n";
    } else {
        cout << count << " " << last << "\n";              // viz: print
    }
    return 0;
}
