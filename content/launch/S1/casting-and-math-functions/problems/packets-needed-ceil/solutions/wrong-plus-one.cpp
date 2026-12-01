#include <iostream>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    int boxes = n / k + 1;     // always adds a box, even when the last box is already full
    cout << boxes << "\n";
    return 0;
}
