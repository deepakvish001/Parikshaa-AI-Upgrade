#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int total, people, absent;
    cin >> total >> people >> absent;   // viz: read
    int share = total / people;         // viz: divide
    cout << share << "\n";              // viz: print
    return 0;
}
