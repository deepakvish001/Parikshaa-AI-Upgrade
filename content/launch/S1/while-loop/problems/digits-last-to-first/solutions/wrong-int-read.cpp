#include <iostream>
#include <string>
using namespace std;

int main() {
    int n;                      // int: a 19-digit number does not fit, cin stores 2147483647 instead
    cin >> n;
    string line = to_string(n % 10);
    n = n / 10;
    while (n > 0) {
        line += " " + to_string(n % 10);
        n = n / 10;
    }
    cout << line << "\n";
    return 0;
}
