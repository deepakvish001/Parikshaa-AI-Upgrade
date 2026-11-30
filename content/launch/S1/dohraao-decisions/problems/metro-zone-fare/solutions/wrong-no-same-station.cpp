#include <iostream>
#include <cstdlib>
using namespace std;

int main() {
    long long n, k, s, e;
    cin >> n >> k >> s >> e;
    long long zs = (s - 1) / k + 1;
    long long ze = (e - 1) / k + 1;
    long long fare = 10 + 15 * llabs(zs - ze);   // forgets that s == e is not a trip at all: prints 10
    cout << fare << "\n";
    return 0;
}
