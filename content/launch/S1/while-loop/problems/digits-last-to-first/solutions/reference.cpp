#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                               // viz: read
    long long digit = n % 10;
    string line = to_string(digit);         // viz: first
    n = n / 10;
    while (n > 0) {
        digit = n % 10;
        line += " " + to_string(digit);     // viz: digit
        n = n / 10;
    }
    cout << line << "\n";                   // viz: print
    return 0;
}
