#include <bits/stdc++.h>
using namespace std;

const int MOD = 1000000007;

// The place of the other end of the piece whose end is at place p.
int partnerOf(int state, int p) {
    int step = (state >> (2 * p) & 3) == 1 ? 1 : -1, depth = 0;
    while (true) {
        int d = state >> (2 * p) & 3;
        if (d == 1) depth++;
        if (d == 2) depth--;
        if (depth == 0) return p;
        p += step;
    }
}

// Glue the state to its turned copy through the middle. Is the result one loop?
bool oneLoop(int state, int c, bool odd, const string& middle) {
    // nodes 0..c-1: open ends above the middle; nodes c..2c-1: open ends below it
    int arc[16], link[16], ends = 0;
    fill(arc, arc + 16, -1);
    fill(link, link + 16, -1);
    for (int j = 0; j < c; j++) {
        if (state >> (2 * j) & 3) {
            int other = partnerOf(state, j);
            arc[j] = other;
            arc[2 * c - 1 - j] = 2 * c - 1 - other;
            ends += 2;
        }
    }
    int carried = -1;  // the open end that walks to the right inside the middle row
    for (int j = 0; j < c; j++) {
        bool above = arc[j] >= 0, below = arc[c + j] >= 0;
        if (!odd) {
            if (above != below) return false;
            link[j] = c + j;
            link[c + j] = j;
            continue;
        }
        if (above && below && carried >= 0) return false;
        bool used = above || below || carried >= 0;
        if (middle[j] == (used ? '#' : '*')) return false;
        int end = above ? j : c + j;
        if (above && below) {
            link[j] = c + j;
            link[c + j] = j;
        } else if ((above || below) && carried < 0) {
            carried = end;
        } else if (above || below) {
            link[carried] = end;
            link[end] = carried;
            carried = -1;
        }
    }
    int first = 0;
    while (arc[first] < 0) first++;
    int node = first, seen = 0;
    do {
        node = link[arc[node]];
        seen += 2;
    } while (node != first);
    return seen == ends;
}

// Return the number of lanes modulo 1000000007.
int countLanes(int r, int c, const vector<string>& grid) {
    auto sign = [&](int i, int j) {
        char x = grid[i][j], y = grid[r - 1 - i][c - 1 - j];
        if (x == '#' || y == '#') return '#';
        return x == '*' || y == '*' ? '*' : '.';
    };
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++)
            if (grid[i][j] == '*' && grid[i][j] == '#') return 0;
    vector<int> where(1 << (2 * c + 2), -1);
    vector<pair<int, long long>> layer = {{0, 1}}, following;
    for (int i = 0; i < r / 2; i++) {
        for (auto& entry : layer) entry.first <<= 2;
        for (int j = 0; j < c; j++) {
            char here = sign(i, j);
            int a = 2 * j, b = 2 * j + 2;
            following.clear();
            for (auto [state, ways] : layer) {
                auto put = [&](int s, long long add) {
                    if (where[s] < 0) {
                        where[s] = following.size();
                        following.push_back({s, 0});
                    }
                    long long& cell = following[where[s]].second;
                    cell = (cell + add) % MOD;
                };
                int left = state >> a & 3, up = state >> b & 3;
                int rest = state & ~(15 << a);
                if (here == '#') {
                    if (left == 0 && up == 0) put(state, ways);
                } else if (left == 0 && up == 0) {
                    if (here == '.') put(state, ways);
                    if (j < c - 1) put(state | 1 << a | 2 << b, ways);
                } else if (left == 0 || up == 0) {
                    int end = left + up;
                    put(rest | end << a, ways);
                    if (j < c - 1) put(rest | end << b, ways);
                } else if (left == 1 && up == 1) {
                    put(rest ^ 3 << (2 * partnerOf(state, j + 1)), ways);
                } else if (left == 2 && up == 2) {
                    put(rest ^ 3 << (2 * partnerOf(state, j)), ways);
                } else if (left == 2 && up == 1) {
                    put(rest, ways);
                }
            }
            for (auto& entry : following) where[entry.first] = -1;
            layer.swap(following);  // viz: plot
        }
    }
    bool odd = r % 2 == 1;
    string middle;
    if (odd)
        for (int j = 0; j < c; j++) middle += sign(r / 2, j);
    long long total = 0;
    for (auto [state, ways] : layer) {
        if (state != 0 && oneLoop(state, c, odd, middle)) total += ways;
    }
    return (int)(total % MOD);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (string& row : grid) cin >> row;
    cout << countLanes(r, c, grid) << '\n';
    return 0;
}
