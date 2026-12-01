#include <iostream>
using namespace std;

int main() {
    int days;   // the days fit in int ...
    cin >> days;
    long long seconds = days * 86400;   // ... but int * int is done in int, before the big box gets the value
    cout << seconds << "\n";
    return 0;
}
