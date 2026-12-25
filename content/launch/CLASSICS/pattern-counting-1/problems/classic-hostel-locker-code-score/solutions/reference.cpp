#include <bits/stdc++.h>
using namespace std;

// Return {placed, misplaced}.
pair<int, int> scoreGuess(const string& secret, const string& guess) {
    int balance[10] = {0};
    int placed = 0, misplaced = 0;
    for (size_t i = 0; i < secret.size(); i++) {
        int s = secret[i] - '0', g = guess[i] - '0';
        if (s == g) {
            placed++;  // viz: hit
        } else {
            if (balance[s] < 0) misplaced++;
            balance[s]++;
            if (balance[g] > 0) misplaced++;
            balance[g]--;  // viz: miss
        }
    }
    return {placed, misplaced};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string secret, guess;
    cin >> secret >> guess;
    auto [placed, misplaced] = scoreGuess(secret, guess);
    cout << placed << ' ' << misplaced << '\n';
    return 0;
}
