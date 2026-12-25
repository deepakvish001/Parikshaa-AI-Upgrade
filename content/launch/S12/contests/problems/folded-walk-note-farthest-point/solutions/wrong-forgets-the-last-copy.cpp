#include <bits/stdc++.h>
using namespace std;

struct Frame {
    long long x, y, times;
    array<long long, 4> peak;
};

// note is the folded route. Return {largest distance, end x, end y}.
array<long long, 3> farthest(const string& note) {
    const int sx[4] = {1, 1, -1, -1}, sy[4] = {1, -1, 1, -1};
    vector<Frame> stack;
    long long x = 0, y = 0, count = 0;
    array<long long, 4> peak = {0, 0, 0, 0};
    for (char ch : note) {
        if (ch >= '0' && ch <= '9') {
            count = count * 10 + (ch - '0');
            continue;
        }
        long long times = count ? count : 1;
        count = 0;
        if (ch == '(') {
            stack.push_back({x, y, times, peak});
            x = y = 0;
            peak = {0, 0, 0, 0};
            continue;
        }
        long long dx, dy;
        array<long long, 4> inner;
        if (ch == ')') {
            dx = x, dy = y, inner = peak;
            x = stack.back().x, y = stack.back().y, times = stack.back().times, peak = stack.back().peak;
            stack.pop_back();
        } else {
            dx = (ch == 'E') - (ch == 'W');
            dy = (ch == 'N') - (ch == 'S');
            for (int i = 0; i < 4; i++) inner[i] = std::max(0LL, sx[i] * dx + sy[i] * dy);
        }
        for (int i = 0; i < 4; i++) {
            long long last = std::max(0LL, (times - 1) * (sx[i] * dx + sy[i] * dy));
            peak[i] = std::max({peak[i], sx[i] * x + sy[i] * y + inner[i], sx[i] * (x + times * dx) + sy[i] * (y + times * dy)});
        }
        x += times * dx, y += times * dy;  // viz: block
    }
    return {*max_element(peak.begin(), peak.end()), x, y};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string note;
    cin >> note;
    auto answer = farthest(note);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << '\n';
    return 0;
}
