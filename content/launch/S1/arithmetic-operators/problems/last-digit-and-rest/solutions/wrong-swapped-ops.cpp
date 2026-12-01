#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int d = n / 10;   // / and % are swapped
    int r = n % 10;
    cout << d << " " << r << "\n";
    return 0;
}
