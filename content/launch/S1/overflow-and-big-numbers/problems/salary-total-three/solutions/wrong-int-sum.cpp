#include <iostream>
using namespace std;

int main() {
    int salem, hosur, trichy;   // each bill fits in int ...
    cin >> salem >> hosur >> trichy;
    long long total = salem + hosur + trichy;   // ... but the additions happen in int, before the big box gets the value
    cout << total << "\n";
    return 0;
}
