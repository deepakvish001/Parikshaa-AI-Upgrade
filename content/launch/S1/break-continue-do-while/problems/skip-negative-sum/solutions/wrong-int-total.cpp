#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int total = 0;              // int: the total can pass 2147483647 and wrap around
    int count = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (x < 0) {
            continue;
        }
        total += x;
        count++;
    }
    cout << total << " " << count << "\n";
    return 0;
}
