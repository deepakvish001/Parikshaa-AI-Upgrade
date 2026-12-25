#include <bits/stdc++.h>
using namespace std;

int main() {
    string a;    // the first team is already read
    string b;    // the second team is already read
    int x;    // the first team's goals are already read
    int y;    // the second team's goals are already read
    cin >> a >> b >> x >> y;

    int total = x + y;  // viz: s1
    cout << a << " " << x << " - " << y << " " << b << '\n';  // viz: s2
    cout << "Total goals: " << total << '\n';  // viz: s3
    return 0;
}
