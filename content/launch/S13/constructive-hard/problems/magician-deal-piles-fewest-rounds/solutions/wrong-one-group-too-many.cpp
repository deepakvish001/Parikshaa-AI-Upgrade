#include <bits/stdc++.h>
using namespace std;

// Return the rounds; each round lists the spots (1..p) in dealing order.
vector<vector<int>> dealPlan(int n, int p, vector<int> deck) {
    vector<int> place(n + 1), code(n + 1);
    for (int i = 0; i < n; i++) place[deck[i]] = i;
    int k = 0;
    long long codes = 1;
    while (true) {
        code[1] = 0;
        for (int v = 2; v <= n; v++) {
            bool split = (place[v] < place[v - 1]) == (k % 2 == 0);
            code[v] = code[v - 1] + split;  // viz: code
        }
        if (codes > code[n] + 1 || code[n] == 0) break;
        k++;
        codes *= p;
    }
    vector<vector<int>> rounds;
    long long power = 1;
    for (int r = 1; r <= k; r++) {
        vector<int> spots;
        vector<vector<int>> piles(p);
        for (int card : deck) {
            int s = code[card] / power % p;
            if ((k - r) % 2 == 1) s = p - 1 - s;
            spots.push_back(s + 1);
            piles[s].push_back(card);
        }
        rounds.push_back(spots);
        deck.clear();
        for (auto& pile : piles) deck.insert(deck.end(), pile.rbegin(), pile.rend());
        power *= p;
    }
    return rounds;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, p;
    cin >> n >> p;
    vector<int> deck(n);
    for (auto& card : deck) cin >> card;
    auto rounds = dealPlan(n, p, deck);
    string text = to_string(rounds.size()) + "\n";
    for (auto& spots : rounds) {
        for (int s : spots) {
            text += char('0' + s);
            text += ' ';
        }
        text.back() = '\n';
    }
    cout << text;
    return 0;
}
