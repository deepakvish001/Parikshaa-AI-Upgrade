#include <bits/stdc++.h>
using namespace std;

struct Game {
    int price;
    int stars;
};

int bestGame(int n, int budget, const vector<Game>& games) {
    int best = -1;
    for (int i = 0; i < n; i++) {
        const Game& g = games[i];
        if (g.price > budget) continue;  // viz: look
        if (best == -1 || g.stars > games[best - 1].stars ||
            (g.stars == games[best - 1].stars && g.price < games[best - 1].price)) {
            best = i + 1;
        }
    }
    return best;
}

int main() {
    int n, budget;
    cin >> n >> budget;
    vector<Game> games(n);
    for (Game& g : games) cin >> g.price >> g.stars;
    cout << bestGame(n, budget, games) << '\n';
    return 0;
}
