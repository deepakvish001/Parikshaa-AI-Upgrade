#include <iostream>
using namespace std;

int main() {
    int f, l;
    cin >> f >> l;
    long long total = 0;
    for (int i = f; i <= l; i++) {
        total += i;
    }
    // "from f to l there are l - f seats": forgets that both ends are included, so the count is 1 short
    cout << (l - f) << " " << total << "\n";
    return 0;
}
