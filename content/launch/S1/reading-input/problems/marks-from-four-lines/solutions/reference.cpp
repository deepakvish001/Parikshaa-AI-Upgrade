#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    getline(cin, name);                          // viz: name
    int m1, m2, m3;
    cin >> m1 >> m2 >> m3;                       // viz: marks
    int total = m1 + m2 + m3;                    // viz: add
    cout << name << ": total " << total << "\n"; // viz: print
    return 0;
}
