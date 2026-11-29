#include <iostream>
using namespace std;

int main() {
    long long a, d;
    int c;
    cin >> a >> d >> c;
    long long term = a;
    for (int i = 1; i < c; i++) {        // i < c runs only c - 1 rounds, so the last stone is missing
        if (i > 1) cout << ' ';
        cout << term;
        term += d;
    }
    cout << "\n";
    return 0;
}
