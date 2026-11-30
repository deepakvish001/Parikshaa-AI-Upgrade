#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    int h = t % 60;   // / and % are swapped
    int m = t / 60;
    cout << h << " " << m << "\n";
    return 0;
}
