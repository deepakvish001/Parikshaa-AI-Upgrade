#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long days;
    cin >> days;                            // viz: read
    long long perDay = 86400;               // viz: perday
    long long seconds = days * perDay;      // viz: multiply
    cout << seconds << "\n";                // viz: print
    return 0;
}
