#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Split roll numbers into two lists by house: 'R' (red) and 'B' (blue).
    vector<int> red, blue;
    for (int i = 0; i < n; i++) {
        int roll;
        char house;
        cin >> roll >> house;
        if (house == 'R') red.push_back(roll);
        else blue.push_back(roll);
    }
    cout << "red " << red.size() << ":";
    for (int r : red) cout << ' ' << r;
    cout << "\nblue " << blue.size() << ":";
    for (int b : blue) cout << ' ' << b;
    cout << '\n';
    return 0;
}
