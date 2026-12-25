#include <bits/stdc++.h>
using namespace std;

int main() {
    int h; cin >> h;   // the hours is already read
    int m; cin >> m;   // the minutes is already read  // viz: read

    int total = (h + m) * 60;  // viz: total
    cout << "Rain: " << total << " minutes\n";  // viz: show
    return 0;
}
