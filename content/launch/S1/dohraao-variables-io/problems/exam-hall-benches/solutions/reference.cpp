#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                   // viz: read
    int benches = (n + 3 - 1) / 3;              // viz: benches
    int rooms = (benches + 20 - 1) / 20;        // viz: rooms
    cout << benches << "\n";
    cout << rooms << "\n";                      // viz: print
    return 0;
}
