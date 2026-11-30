#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long length, width;
    cin >> length >> width;                 // viz: read
    long long area = length * width;        // viz: multiply
    cout << area << "\n";                   // viz: print
    return 0;
}
