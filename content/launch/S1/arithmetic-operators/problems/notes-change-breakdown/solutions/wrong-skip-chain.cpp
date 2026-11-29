#include <iostream>
using namespace std;

int main() {
    int a;
    cin >> a;
    int n500 = a / 500;
    int n200 = a % 500 / 200;
    int n100 = a % 200 / 100;    // skips the 500 step: a % 200 is not what is left after 500s and 200s
    int left = a % 100;
    cout << n500 << " " << n200 << " " << n100 << " " << left << "\n";
    return 0;
}
