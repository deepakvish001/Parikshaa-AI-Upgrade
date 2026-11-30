#include <iostream>
using namespace std;

int main() {
    long long a, b, k;
    cin >> a >> b >> k;
    long long count = 0;
    long long i = a;
    while (i < b) {
        count = count + 1;
        i = i + k;
    }
    // prints i after the loop: that is the value that FAILED the check, not the last one inside the body
    if (count == 0) {
        cout << 0 << " NONE\n";
    } else {
        cout << count << " " << i << "\n";
    }
    return 0;
}
