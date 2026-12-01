#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long h, u, d;
    cin >> h >> u >> d;                             // viz: read
    long long days;
    if (u >= h) {
        days = 1;                                   // out on day 1, before any night
    } else {
        long long rest = h - u;                     // viz: rest
        long long step = u - d;                     // viz: step
        long long more = (rest + step - 1) / step;  // viz: more
        days = 1 + more;                            // viz: days
    }
    cout << days << "\n";                           // viz: show
    return 0;
}
