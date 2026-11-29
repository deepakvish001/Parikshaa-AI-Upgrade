#include <bits/stdc++.h>
using namespace std;

// n schools each get k sticker sheets, and every sheet has s stickers. n, k, s <= 10^6.
// The total n * k * s can reach 10^18: it needs long long, and the multiplication must happen in long long.
int main() {
    long long n, k, s;
    cin >> n >> k >> s;
    cout << n * k * s << '\n';
    int ni = 1000000, ki = 1000000;
    cout << 1LL * ni * ki << '\n';   // 1LL makes the multiplication 64-bit
    return 0;
}
