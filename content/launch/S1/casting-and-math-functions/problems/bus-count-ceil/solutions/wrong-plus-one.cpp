#include <iostream>
using namespace std;

int main() {
    int s, b;
    cin >> s >> b;
    cout << s / b + 1 << "\n";     // one bus too many when s is an exact multiple of b
    return 0;
}
