#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                               // viz: read
    int tens = n / 10;                      // viz: tens
    int ones = n % 10;                      // viz: ones
    int swapped = ones * 10 + tens;         // viz: build
    cout << swapped << "\n";                // viz: print
    return 0;
}
