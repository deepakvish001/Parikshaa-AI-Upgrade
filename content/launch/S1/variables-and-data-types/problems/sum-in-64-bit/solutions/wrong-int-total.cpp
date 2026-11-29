#include <iostream>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    int total = a + b;   // the right sum is squeezed into an int box and wraps
    cout << "Total: " << total << "\n";
    return 0;
}
