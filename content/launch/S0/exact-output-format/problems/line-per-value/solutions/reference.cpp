#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string f1, f2, f3;
    cin >> f1 >> f2 >> f3;                         // viz: read
    cout << f1 << "\n";                           // viz: first
    cout << f2 << "\n";
    cout << f3 << "\n";                           // viz: list-done
    string line = f1 + " " + f2 + " " + f3;        // viz: build
    cout << line << "\n";                         // viz: print
    return 0;
}
