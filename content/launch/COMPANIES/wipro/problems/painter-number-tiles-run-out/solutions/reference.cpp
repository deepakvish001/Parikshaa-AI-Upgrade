#include <bits/stdc++.h>
using namespace std;

// Return the last house that gets its full number, or 0.
long long lastPainted(long long first, long long tiles) {
    long long house = first, end = 1;
    int digits = 0;
    while (end <= first) { end *= 10; digits++; }  // viz: start
    while (true) {
        long long here = end - house;
        long long take = min(here, tiles / digits);  // viz: block
        house += take;
        tiles -= take * digits;
        if (take < here) break;
        digits++;
        end *= 10;
    }
    return house > first ? house - 1 : 0;  // viz: stop
}

int main() {
    long long first, tiles;
    cin >> first >> tiles;
    cout << lastPainted(first, tiles) << '\n';
    return 0;
}
