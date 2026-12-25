#include <bits/stdc++.h>
using namespace std;

int main() {
    int w, low, high, rain;
    cin >> w >> low >> high >> rain;
    bool enough = w >= low;  // viz: lo
    bool gentle = w <= high;  // viz: hi
    bool dry = rain == 0;  // viz: wet
    cout << (enough && gentle && dry ? "YES" : "NO") << '\n';  // viz: ans
    return 0;
}
