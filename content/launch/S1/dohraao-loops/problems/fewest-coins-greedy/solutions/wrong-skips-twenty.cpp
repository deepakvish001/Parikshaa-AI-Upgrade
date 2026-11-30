#include <iostream>
using namespace std;

int main() {
    int a;
    cin >> a;
    int count = 0;
    for (int k = 1; k <= 9; k++) {    // 9 steps: the 20 rupee note was left out of the list
        int d;
        switch (k) {
            case 1: d = 2000; break;
            case 2: d = 500; break;
            case 3: d = 200; break;
            case 4: d = 100; break;
            case 5: d = 50; break;
            case 6: d = 10; break;
            case 7: d = 5; break;
            case 8: d = 2; break;
            default: d = 1; break;
        }
        count += a / d;
        a = a % d;
    }
    cout << count << "\n";
    return 0;
}
