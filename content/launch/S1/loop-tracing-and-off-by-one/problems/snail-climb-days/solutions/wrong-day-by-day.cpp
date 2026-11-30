#include <iostream>
using namespace std;

int main() {
    long long h, u, d;
    cin >> h >> u >> d;
    // correct idea, acted out day by day: one round per day.
    // With h = 10^18 and a gain of 1 a day, that is about 10^18 rounds.
    long long day = 1;
    long long height = u;
    while (height < h) {
        height = height - d + u;
        day++;
    }
    cout << day << "\n";
    return 0;
}
