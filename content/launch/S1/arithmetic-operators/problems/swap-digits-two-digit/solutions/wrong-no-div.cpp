#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    cout << n % 10 * 10 + n << "\n";   // forgot "/ 10": adds the whole n, not its tens digit
    return 0;
}
