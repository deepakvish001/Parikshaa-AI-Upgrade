#include <iostream>
using namespace std;

int main() {
    int a, b, k;
    cin >> a >> b >> k;
    int count = 0;
    for (int i = a; i < b; i++) {                        // i < b: ticket b is never checked
        if (i % k == 0) {
            count++;
        }
    }
    cout << count << "\n";
    return 0;
}
