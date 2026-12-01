#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int age;
    cin >> age;                         // viz: read
    string msg;
    if (age >= 18) {                    // viz: check
        msg = "Can vote";               // 18 itself can vote, so >=
    } else {
        msg = "Cannot vote yet";
    }
    cout << msg << "\n";                // viz: print
    return 0;
}
