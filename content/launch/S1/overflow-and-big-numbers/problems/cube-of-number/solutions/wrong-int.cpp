#include <iostream>
using namespace std;

int main() {
    int n;   // n fits in int ...
    cin >> n;
    long long cube = n * n * n;   // ... but n * n * n is done in int and wraps before the big box sees it
    cout << cube << "\n";
    return 0;
}
