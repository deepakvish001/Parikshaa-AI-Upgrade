#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int g;
    cin >> g;                                              // viz: read
    int lite = g > 10 ? 199 + 20 * (g - 10) : 199;         // viz: lite
    int plus = g > 25 ? 299 + 15 * (g - 25) : 299;         // viz: plus
    int full = 499;
    string name = "LITE";
    int cost = lite;                                       // viz: start
    if (plus < cost) {
        name = "PLUS";
        cost = plus;
    }
    if (full < cost) {
        name = "MAX";
        cost = full;
    }
    cout << name << " " << cost << "\n";                   // viz: print
    return 0;
}
