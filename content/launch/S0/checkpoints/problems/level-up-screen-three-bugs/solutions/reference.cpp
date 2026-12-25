#include <bits/stdc++.h>
using namespace std;

int main() {
    string name;    // the player's name is already read
    int level;    // the finished level is already read
    cin >> name >> level;

    int after = level + 1;  // viz: s1
    cout << "Player: " << name << '\n';  // viz: s2
    cout << "Level: " << level << '\n';  // viz: s3
    cout << "Next level: " << after << '\n';  // viz: s4
    return 0;
}
