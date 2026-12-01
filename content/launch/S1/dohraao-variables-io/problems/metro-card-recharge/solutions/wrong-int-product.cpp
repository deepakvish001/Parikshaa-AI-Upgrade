#include <iostream>
using namespace std;

int main() {
    long long b;
    int k, r;
    cin >> b >> k >> r;
    long long total = b + k * r;     // k * r is worked out in int and overflows before the add
    cout << total << "\n";
    return 0;
}
