#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long r;
    cin >> r;                               // viz: read
    long long paise = r * 100;              // viz: convert
    cout << paise << "\n";                  // viz: print
    return 0;
}
