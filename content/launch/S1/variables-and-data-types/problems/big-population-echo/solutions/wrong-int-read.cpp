#include <iostream>
using namespace std;

int main() {
    int population;          // too small: the largest int is 2147483647
    cin >> population;       // a bigger number fails to read and leaves 2147483647
    cout << "Population: " << population << "\n";
    return 0;
}
