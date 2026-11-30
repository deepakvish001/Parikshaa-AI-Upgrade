#include <iostream>
using namespace std;

int main() {
    int a, p;
    cin >> a >> p;
    if (a == 1 && p == 1) {
        cout << "NOT ALLOWED\n";   // the 2 words are in the wrong branches
    } else {
        cout << "ALLOWED\n";
    }
    return 0;
}
