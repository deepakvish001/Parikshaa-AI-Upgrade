#include <iostream>
using namespace std;

int main() {
    long long s, d, t;
    cin >> s >> d >> t;
    long long money = s;
    long long days = 0;
    // <= instead of <: it treats "money == t" as not reached yet and saves 1 more day
    while (money <= t) {
        money += d;
        days++;
    }
    cout << days << "\n";
    return 0;
}
