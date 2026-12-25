#include <bits/stdc++.h>
using namespace std;

// food holds {row, col}. Return the numbers to print.
vector<int> playSnake(int R, int C, const vector<pair<int, int>>& food, const string& moves) {
    deque<int> body = {0};
    vector<char> taken(R * C, 0);
    taken[0] = 1;
    int r = 0, c = 0, score = 0;
    vector<int> out;
    for (char d : moves) {
        r += (d == 'D') - (d == 'U');
        c += (d == 'R') - (d == 'L');
        bool eats = score < (int)food.size() && food[score].first == r && food[score].second == c;
        if (!eats) {
            taken[body.front()] = 0;
            body.pop_front();
        }
        if (r < 0 || r >= R || c < 0 || c >= C || taken[r * C + c]) {
            out.push_back(-1);
            break;
        }
        body.push_back(r * C + c);  // viz: step
        taken[r * C + c] = 1;
        if (eats) score++;
        out.push_back(score);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int R, C, f, m;
    cin >> R >> C >> f >> m;
    vector<pair<int, int>> food(f);
    for (auto& p : food) cin >> p.first >> p.second;
    string moves;
    cin >> moves;
    for (int x : playSnake(R, C, food, moves)) cout << x << '\n';
    return 0;
}
