#include <iostream>
using namespace std;

int main() {
    int a, b;   // each number fits in int ...
    cin >> a >> b;
    long long product = a * b;   // ... but int * int is done in int, before the big box gets the value
    cout << product << "\n";
    return 0;
}
