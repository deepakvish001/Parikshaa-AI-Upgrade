#include <iostream>
using namespace std;

int main() {
    int length, width;   // each side fits in int ...
    cin >> length >> width;
    long long area = length * width;   // ... but the multiply happens in int, before the big box gets the value
    cout << area << "\n";
    return 0;
}
