#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long result = 0;
    long long place = 1;
    while (n > 0) {
        long long d = n % 10;
        if (d != 0) {
            result = result + d * place;
        }
        place = place * 10;             // moves the place even for a 0, so the zeros come back
        n = n / 10;
    }
    cout << result << "\n";
    return 0;
}
