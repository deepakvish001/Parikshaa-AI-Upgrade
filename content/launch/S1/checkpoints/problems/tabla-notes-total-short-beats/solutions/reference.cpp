#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    int total = 0;
    for (int i = 0; i < n; i++) {
        char note;
        cin >> note;
        int beats;
        switch (note) {
            case 'L': beats = 8; break;
            case 'H': beats = 4; break;
            case 'Q': beats = 2; break;
            default: beats = 1;
        }
        total += beats;  // viz: note
    }
    cout << total << '\n';
    return 0;
}
