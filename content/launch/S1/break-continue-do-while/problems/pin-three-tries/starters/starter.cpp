#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int p;
    cin >> p;   // the right PIN is already read; read each try inside your loop with cin >> a

    // yahan likho: tries = 0; do { tries++, read a try } while (it is wrong and tries < 3); after the loop print OPEN and tries if the last try is right, else BLOCKED

    return 0;
}
