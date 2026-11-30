#include <iostream>
using namespace std;

int main() {
    int n;   // n fits in int ...
    cin >> n;
    long long total = n * (n + 1) / 2;   // ... but n * (n + 1) is done in int and overflows first
    cout << total << "\n";
    return 0;
}
