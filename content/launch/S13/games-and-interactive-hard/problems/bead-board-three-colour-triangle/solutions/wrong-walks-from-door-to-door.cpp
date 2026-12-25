#include <bits/stdc++.h>
using namespace std;

vector<string> board;
int asked = 0;

// the colour of the bead in row r, column c
char ask(int r, int c) {
    if (asked == 3 * (int)board.size() + 10) {
        cout << "Too many questions\n";
        cout.flush();
        exit(0);
    }
    asked++;
    return board[r - 1][c - 1];
}

struct Part {
    int top, left, bottom, right;
};

int side;
vector<string> seen;

char colour(int r, int c) {
    if (seen[r][c] == '?') seen[r][c] = ask(r, c);
    return seen[r][c];
}

// is the number of red-green threads on this straight line odd?
bool doors(int r1, int c1, int r2, int c2) {
    if (r1 == 1 && r2 == 1) return colour(r1, c1) != colour(r2, c2);
    if ((r1 == side && r2 == side) || (c1 == 1 && c2 == 1) || (c1 == side && c2 == side)) return false;
    bool odd = false;
    while (r1 != r2 || c1 != c2) {
        char now = colour(r1, c1);
        if (r1 < r2) r1++;
        else c1++;
        char then = colour(r1, c1);
        if (now != then && now != 'B' && then != 'B') odd = !odd;
    }
    return odd;
}

bool oddRim(Part p) {
    return doors(p.top, p.left, p.top, p.right) ^ doors(p.bottom, p.left, p.bottom, p.right) ^
           doors(p.top, p.left, p.bottom, p.left) ^ doors(p.top, p.right, p.bottom, p.right);
}

// Return {r, c, t}. Call ask(r, c) at most 3n + 10 times.
array<int, 3> findTriangle(int n) {
    side = n;
    seen.assign(n + 1, string(n + 1, '?'));
    set<pair<int, int>> used;
    for (int start = 1; start < n; start++) {
        if (colour(1, start) == colour(1, start + 1) || used.count({start, start + 1})) continue;
        pair<int, int> a = {1, start}, b = {1, start + 1}, before = {0, start};
        while (true) {
            // the bead on the other side of the thread a-b
            pair<int, int> next = {0, 0};
            int steps[6][2] = {{0, 1}, {1, 0}, {1, 1}, {0, -1}, {-1, 0}, {-1, -1}};
            for (auto& s : steps) {
                pair<int, int> x = {a.first + s[0], a.second + s[1]};
                int dr = x.first - b.first, dc = x.second - b.second;
                bool joined = x != b && abs(dr) <= 1 && abs(dc) <= 1 && dr * dc != -1;
                if (joined && x != before) next = x;
            }
            if (next.first < 1) {
                used.insert({min(a.second, b.second), max(a.second, b.second)});
                break;
            }
            char now = colour(next.first, next.second);
            if (now == 'B') {
                int r = min({a.first, b.first, next.first}), c = min({a.second, b.second, next.second});
                bool upper = false;
                for (auto x : {a, b, next})
                    if (x == make_pair(r, c + 1)) upper = true;
                return {r, c, upper ? 1 : 2};
            }
            if (now == colour(a.first, a.second)) {
                before = a;
                a = next;
            } else {
                before = b;
                b = next;
            }
        }
    }
    Part part = {1, 1, n, n};
    while (max(part.bottom - part.top, part.right - part.left) > 1) {
        Part one = part, two = part;
        if (part.right - part.left >= part.bottom - part.top) one.right = two.left = (part.left + part.right) / 2;
        else one.bottom = two.top = (part.top + part.bottom) / 2;
        part = oddRim(one) ? one : two;  // viz: cut
    }
    int r = part.top, c = part.left;
    char x = colour(r, c), y = colour(r, c + 1), z = colour(r + 1, c + 1);
    if (x != y && y != z && x != z) return {r, c, 1};
    return {r, c, 2};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    board.resize(n);
    for (auto& row : board) cin >> row;
    auto [r, c, t] = findTriangle(n);
    cout << r << ' ' << c << ' ' << t << '\n';
    return 0;
}
