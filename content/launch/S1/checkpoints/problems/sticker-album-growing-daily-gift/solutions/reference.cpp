#include <bits/stdc++.h>
using namespace std;

int main() {
    long long have, need;
    cin >> have >> need;
    long long day = 0;
    while (have < need) {
        day++;
        have += day;  // viz: give
    }
    cout << day << '\n';
    return 0;
}
