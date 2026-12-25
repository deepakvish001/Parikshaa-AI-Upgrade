#include <bits/stdc++.h>
using namespace std;

int main() {
    int health;    // the starting health is already read
    int hits;    // the number of hits is already read
    int damage;    // the damage of one hit is already read
    cin >> health >> hits >> damage;

    // this runs, but gives a Wrong Answer: find and fix the bug
    int rest = (health - hits) * damage;
    cout << "Health left: " << rest << '\n';
    return 0;
}
