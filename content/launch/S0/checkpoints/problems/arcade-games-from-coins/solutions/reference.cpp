#include <bits/stdc++.h>
using namespace std;

int main() {
    int coins;    // the child's coins are already read
    int price;    // the coins for one game are already read
    cin >> coins >> price;

    int games = coins / price;  // viz: s1
    int rest = coins - games * price;  // viz: s2
    cout << "Games: " << games << '\n';  // viz: s3
    cout << "Coins left: " << rest << '\n';  // viz: s4
    return 0;
}
