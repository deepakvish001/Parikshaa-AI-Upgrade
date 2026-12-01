#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int bench1, bench2;
    cin >> bench1 >> bench2;                  // viz: read
    int temp = bench1;                        // viz: save
    bench1 = bench2;                          // viz: move
    bench2 = temp;                            // viz: restore
    cout << bench1 << " " << bench2 << "\n";  // viz: print
    return 0;
}
