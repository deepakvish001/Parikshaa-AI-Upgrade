#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long s, d, t;
    cin >> s >> d >> t;                     // viz: read
    long long money = s;
    long long days = 0;
    while (money < t) {
        money += d;
        days++;                             // viz: save
    }
    cout << days << "\n";                   // viz: print
    return 0;
}
