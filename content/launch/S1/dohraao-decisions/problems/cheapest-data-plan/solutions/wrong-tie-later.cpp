#include <iostream>
#include <string>
using namespace std;

int main() {
    int g;
    cin >> g;
    int lite = g > 10 ? 199 + 20 * (g - 10) : 199;
    int plus = g > 25 ? 299 + 15 * (g - 25) : 299;
    int full = 499;
    string name = "LITE";
    int cost = lite;
    if (plus <= cost) {          // <= lets a later plan win a tie
        name = "PLUS";
        cost = plus;
    }
    if (full <= cost) {
        name = "MAX";
        cost = full;
    }
    cout << name << " " << cost << "\n";
    return 0;
}
