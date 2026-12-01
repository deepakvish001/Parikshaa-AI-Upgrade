#include <iostream>
using namespace std;

int main() {
    long long W, H, s;
    cin >> W >> H >> s;
    cout << (W / s) * (H / s) << "\n";     // counts only the whole tiles that fit, leaving the edges bare
    return 0;
}
