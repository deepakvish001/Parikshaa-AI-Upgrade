#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long population;
    cin >> population;                                       // viz: read
    string line = "Population: " + to_string(population);    // viz: build
    cout << line << "\n";                                    // viz: print
    return 0;
}
