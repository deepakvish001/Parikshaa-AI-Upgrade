#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string item;
    int p;
    cin >> item >> p;                                        // viz: read
    string tag = item + ": Rs. " + to_string(p) + "/-";      // viz: build
    cout << tag << "\n";                                     // viz: print
    return 0;
}
