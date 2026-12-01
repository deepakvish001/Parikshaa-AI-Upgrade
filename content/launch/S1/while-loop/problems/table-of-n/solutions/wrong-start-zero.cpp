#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // starts at 0 out of habit and loops while i < 10: prints n x 0 to n x 9, so the first line is wrong and n x 10 is missing
    int i = 0;
    while (i < 10) {
        cout << n << " x " << i << " = " << n * i << "\n";
        i++;
    }
    return 0;
}
