#include <bits/stdc++.h>
using namespace std;

int main() {
    int m;    // the minutes are already read
    int s;    // the seconds are already read
    cin >> m >> s;

    int total = m * 60 + s;  // viz: s1
    cout << m << " min " << s << " sec = " << total << " sec" << '\n';  // viz: s2
    return 0;
}
