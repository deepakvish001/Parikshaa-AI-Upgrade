#include <iostream>
using namespace std;

int main() {
    int c, p, s;
    cin >> c >> p >> s;
    int sales = c * p;
    cout << sales << "\n";     // forgets the second number: the cash at the end
    return 0;
}
