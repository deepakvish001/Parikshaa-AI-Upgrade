#include <bits/stdc++.h>
using namespace std;

// Bug: 2 stacks are O(1) for letters, arrows, Backspace and Delete, but Home and
// End move every letter from 1 stack to the other. 250000 letters followed by
// 250000 keys H, E, H, E, ... move about 6*10^10 letters: far too slow.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    string keys;
    cin >> k >> keys;
    vector<char> left, right;  // right holds the letters after the cursor, nearest last
    for (char key : keys) {
        if (key >= 'a') left.push_back(key);
        else if (key == 'L') {
            if (!left.empty()) right.push_back(left.back()), left.pop_back();
        } else if (key == 'R') {
            if (!right.empty()) left.push_back(right.back()), right.pop_back();
        } else if (key == 'B') {
            if (!left.empty()) left.pop_back();
        } else if (key == 'D') {
            if (!right.empty()) right.pop_back();
        } else if (key == 'H') {
            while (!left.empty()) right.push_back(left.back()), left.pop_back();
        } else {
            while (!right.empty()) left.push_back(right.back()), right.pop_back();
        }
    }
    string text(left.begin(), left.end());
    text.append(right.rbegin(), right.rend());
    cout << (text.empty() ? "EMPTY" : text) << "\n";
    return 0;
}
