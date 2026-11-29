#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a;
    cin >> a;                               // viz: read
    string line = "Age: " + to_string(a);   // viz: build
    cout << line << "\n";                   // viz: print
    return 0;
}
