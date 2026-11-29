#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int L, g;
    cin >> L >> g;
    int posts = 0;                           // viz: start
    for (int pos = 0; pos <= L; pos += g) {  // positions 0, g, 2g, ..., L
        posts++;                             // viz: count
    }
    cout << posts << "\n";                   // viz: done
    return 0;
}
