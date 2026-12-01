#include <iostream>
#include <cstdlib>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, k, s, e;
    cin >> n >> k >> s >> e;                                // viz: read
    long long zs = (s - 1) / k + 1;                         // viz: zs
    long long ze = (e - 1) / k + 1;                         // viz: ze
    long long crossed = llabs(zs - ze);                     // viz: crossed
    long long fare = (s == e) ? 0 : 10 + 15 * crossed;      // viz: fare
    cout << fare << "\n";                                   // viz: print
    return 0;
}
