#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    for (int i = a; i <= b; i += 2) {           // starts at a even when a is even: prints the even numbers
        if (i > a) cout << ' ';
        cout << i;
    }
    cout << "\n";
    return 0;
}
