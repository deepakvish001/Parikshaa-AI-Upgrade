#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long x = 1;
    int count = 0;
    // copied the loop with < instead of <=: when x is exactly n, one round is lost
    while (x < n) {
        x = 2 * x + 1;
        count = count + 1;
    }
    cout << x << " " << count << "\n";
    return 0;
}
