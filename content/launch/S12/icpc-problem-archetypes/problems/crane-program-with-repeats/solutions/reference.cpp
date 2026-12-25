#include <bits/stdc++.h>
using namespace std;

struct Piece {
    long long n = 0, dx = 0, dy = 0;
    int r = 0;
    long long lx = 0, hx = 0, ly = 0, hy = 0;
};

static void turnBy(long long& x, long long& y, int r) {
    long long a = x, b = y;
    if (r == 1) x = b, y = -a;
    else if (r == 2) x = -a, y = -b;
    else if (r == 3) x = -b, y = a;
}

static Piece joinPieces(const Piece& a, const Piece& b) {
    long long sx = b.dx, sy = b.dy, ax = b.lx, ay = b.ly, bx = b.hx, by = b.hy;
    turnBy(sx, sy, a.r);
    turnBy(ax, ay, a.r);
    turnBy(bx, by, a.r);
    Piece c;
    c.n = a.n + b.n;
    c.dx = a.dx + sx;
    c.dy = a.dy + sy;
    c.r = (a.r + b.r) % 4;
    c.lx = min(a.lx, a.dx + min(ax, bx));
    c.hx = max(a.hx, a.dx + max(ax, bx));
    c.ly = min(a.ly, a.dy + min(ay, by));
    c.hy = max(a.hy, a.dy + max(ay, by));
    return c;
}

static Piece repeatPiece(const Piece& body, long long k) {
    if (body.r == 0) {
        long long farX = (k - 1) * body.dx, farY = (k - 1) * body.dy;
        Piece c = body;
        c.n = k * body.n;
        c.dx = k * body.dx;
        c.dy = k * body.dy;
        c.lx = min(body.lx, body.lx + farX);
        c.hx = max(body.hx, body.hx + farX);
        c.ly = min(body.ly, body.ly + farY);
        c.hy = max(body.hy, body.hy + farY);
        return c;
    }
    long long period = body.r == 2 ? 2 : 4;
    Piece whole, rest;
    for (long long copy = 0; copy < min(k, period); copy++) {
        if (copy == k % period) rest = whole;
        whole = joinPieces(whole, body);
    }
    if (k < period) rest = whole;
    whole.n = k * body.n;
    whole.dx = rest.dx;
    whole.dy = rest.dy;
    whole.r = int(k * body.r % 4);
    return whole;
}

struct Node {
    vector<int> kids;
    vector<Piece> sums = {Piece()};
    long long k = 1;
};
vector<long long> craneProgram(const string& program, const vector<long long>& times) {
    vector<Node> nodes;
    vector<Node> stack(1);
    long long number = 0;
    for (char ch : program) {
        if (isdigit((unsigned char)ch)) {
            number = number * 10 + (ch - '0');
            continue;
        }
        if (ch == '(') {
            stack.push_back(Node());
            stack.back().k = number;
            number = 0;
            continue;
        }
        int child = -1;
        Piece piece;
        if (ch == ')') {
            Node done = move(stack.back());
            stack.pop_back();
            piece = repeatPiece(done.sums.back(), done.k);
            nodes.push_back(move(done));
            child = nodes.size() - 1;
        } else if (ch == 'F') {
            piece.n = piece.dy = piece.hy = 1;
        } else {
            piece.r = ch == 'R' ? 1 : 3;
        }
        stack.back().kids.push_back(child);
        stack.back().sums.push_back(joinPieces(stack.back().sums.back(), piece));  // viz: join
    }
    nodes.push_back(move(stack[0]));
    Piece all = nodes.back().sums.back();
    vector<long long> answer = {all.lx, all.hx, all.ly, all.hy};
    for (long long t : times) {
        long long x = 0, y = 0;
        int h = 0;
        const Node* node = &nodes.back();
        while (t > 0) {
            int i = lower_bound(node->sums.begin(), node->sums.end(), t, [](const Piece& p, long long v) { return p.n < v; }) - node->sums.begin() - 1;
            const Piece& before = node->sums[i];
            long long sx = before.dx, sy = before.dy;
            turnBy(sx, sy, h);
            x += sx;
            y += sy;
            h = (h + before.r) % 4;
            t -= before.n;
            int child = node->kids[i];
            if (child < 0) {
                sx = 0, sy = 1;
                turnBy(sx, sy, h);
                x += sx;
                y += sy;
                break;
            }
            node = &nodes[child];
            const Piece& body = node->sums.back();
            long long full = (t - 1) / body.n;
            t -= full * body.n;
            if (body.r == 0) {
                sx = body.dx, sy = body.dy;
                turnBy(sx, sy, h);
                x += full * sx;
                y += full * sy;
            } else {
                for (int copy = 0; copy < full % 4; copy++) {
                    sx = body.dx, sy = body.dy;
                    turnBy(sx, sy, h);
                    x += sx;
                    y += sy;
                    h = (h + body.r) % 4;
                }
            }
        }
        answer.push_back(x);  // viz: answer
        answer.push_back(y);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string program;
    int q;
    cin >> program >> q;
    vector<long long> times(q);
    for (auto& t : times) cin >> t;
    vector<long long> answer = craneProgram(program, times);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << ' ' << answer[3] << '\n';
    for (size_t i = 4; i < answer.size(); i += 2) cout << answer[i] << ' ' << answer[i + 1] << '\n';
    return 0;
}
