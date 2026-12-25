#include <bits/stdc++.h>
using namespace std;

// Return {winner, number of plates left}.
pair<string, int> plateGame(const string& s) {
    string stack;
    int moves = 0;
    for (char letter : s) {
        if (!stack.empty() && stack.back() == letter) {
            stack.pop_back();  // viz: pop
            moves++;
        } else {
            stack.push_back(letter);  // viz: push
        }
    }
    return {moves % 2 ? "Tara" : "Kabir", (int)stack.size()};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    auto [winner, left] = plateGame(s);
    cout << winner << ' ' << left << '\n';
    return 0;
}
