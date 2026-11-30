#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string first, second;
    getline(cin, first);           // viz: read-first
    getline(cin, second);          // viz: read-second
    cout << second << "\n";        // viz: print-second
    cout << first << "\n";         // viz: print-first
    return 0;
}
