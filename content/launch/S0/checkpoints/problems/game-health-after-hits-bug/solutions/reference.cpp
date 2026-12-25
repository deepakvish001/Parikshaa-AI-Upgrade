#include <bits/stdc++.h>
using namespace std;

int main() {
    int health;    // the starting health is already read
    int hits;    // the number of hits is already read
    int damage;    // the damage of one hit is already read
    cin >> health >> hits >> damage;

    int rest = health - hits * damage;  // viz: s1
    cout << "Health left: " << rest << '\n';  // viz: s2
    return 0;
}
