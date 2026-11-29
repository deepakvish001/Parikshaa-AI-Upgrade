#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    int steps = 0;
    while (n != 1) {
        if (n % 2 == 0) {
            n = n / 2;
            steps++;
        } else {
            n = 3 * n + 1;      // forgets steps++ here: only the halving moves are counted
        }
    }
    cout << steps << "\n";
    return 0;
}
