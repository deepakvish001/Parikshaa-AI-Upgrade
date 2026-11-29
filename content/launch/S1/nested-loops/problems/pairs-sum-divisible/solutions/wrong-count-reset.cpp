#include <iostream>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    int count = 0;
    for (int i = 1; i <= n; i++) {
        count = 0;                         // reset in every round: only the last box's pairs survive
        for (int j = i + 1; j <= n; j++) {
            if ((i + j) % k == 0) {
                count++;
            }
        }
    }
    cout << count << "\n";
    return 0;
}
