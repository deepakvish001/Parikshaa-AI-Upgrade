#include <bits/stdc++.h>
using namespace std;

int lay(int* left) {
    int total = 0;
    for (int i = 0; i < 26; i++) {
        if (left[i] == 0) continue;
        left[i]--;
        total += 1 + lay(left);  // viz: word
        left[i]++;
    }
    return total;
}

// Return how many different non-empty words the tiles can lay.
int countWords(const string& tiles) {
    int left[26] = {0};
    for (char c : tiles) left[c - 'A']++;
    return lay(left);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string tiles;
        cin >> tiles;
        cout << countWords(tiles) << '\n';
    }
    return 0;
}
