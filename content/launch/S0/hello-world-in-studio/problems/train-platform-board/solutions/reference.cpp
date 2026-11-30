#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string train;
    int p;
    cin >> train;                                                              // viz: train
    cin >> p;                                                                  // viz: platform
    string line = train + " Express arrives on platform " + to_string(p) + "."; // viz: build
    cout << line << "\n";                                                      // viz: print
    return 0;
}
