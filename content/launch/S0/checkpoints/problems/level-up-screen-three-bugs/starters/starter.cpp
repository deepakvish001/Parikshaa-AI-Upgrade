#include <bits/stdc++.h>
using namespace std;

int main() {
    string name;    // the player's name is already read
    int level;    // the finished level is already read
    cin >> name >> level;

    // this runs, but gives a Wrong Answer: find and fix the 3 bugs
    int after = level;
    cout << "DEBUG " << name << '\n';
    cout << "Player: " << name << '\n';
    cout << "Levl: " << level << '\n';
    cout << "Next level: " << after << '\n';
    return 0;
}
