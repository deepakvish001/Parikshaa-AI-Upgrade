#include <bits/stdc++.h>
using namespace std;

// bytes holds values 0..255. Return the number of characters, or -1.
int countCharacters(const vector<int>& bytes) {
    int need = 0, chars = 0;
    for (int b : bytes) {
        if (need > 0) {
            if ((b >> 6) != 2) return -1;
            need--;  // viz: follow
        } else {
            if ((b >> 7) == 0) need = 0;
            else if ((b >> 5) == 6) need = 1;
            else if ((b >> 4) == 14) need = 2;
            else if ((b >> 4) == 15) need = 3;
            else return -1;
            chars++;  // viz: start
        }
    }
    return need == 0 ? chars : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> bytes(n);
    for (int& b : bytes) cin >> b;
    cout << countCharacters(bytes) << '\n';
    return 0;
}
