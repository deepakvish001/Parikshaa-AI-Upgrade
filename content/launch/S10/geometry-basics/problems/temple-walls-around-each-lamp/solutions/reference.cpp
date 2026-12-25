#include <bits/stdc++.h>
using namespace std;

struct Wall {
    long long area;
    int from, size;
};

long long turnOf(long long ax, long long ay, long long bx, long long by, long long px, long long py) {
    return (bx - ax) * (py - ay) - (by - ay) * (px - ax);
}

// 1 strictly inside, 0 on the wall, -1 outside
int sideOf(const long long* x, const long long* y, int s, long long px, long long py) {
    long long ox = x[0], oy = y[0];
    long long first = turnOf(ox, oy, x[1], y[1], px, py), final = turnOf(ox, oy, x[s - 1], y[s - 1], px, py);
    if (first < 0 || final > 0) return -1;
    int low = 1, high = s - 2;
    while (low < high) {
        int mid = (low + high + 1) / 2;
        if (turnOf(ox, oy, x[mid], y[mid], px, py) >= 0) low = mid;
        else high = mid - 1;
    }
    long long turn = turnOf(x[low], y[low], x[low + 1], y[low + 1], px, py);
    if (turn <= 0) return turn == 0 ? 0 : -1;
    if ((low == 1 && first == 0) || (low == s - 2 && final == 0)) return 0;
    return 1;
}

// Wall i has sizes[i] corners, listed one wall after another in x and y. Return one answer per place.
vector<int> wallsAround(const vector<int>& sizes, vector<long long> x, vector<long long> y, const vector<long long>& px, const vector<long long>& py) {
    vector<Wall> walls;
    int start = 0;
    for (int s : sizes) {
        long long area = 0;
        for (int i = 0; i < s; i++) {
            int j = start + (i + s - 1) % s;
            area += x[j] * y[start + i] - y[j] * x[start + i];
        }
        if (area < 0) {
            reverse(x.begin() + start, x.begin() + start + s);
            reverse(y.begin() + start, y.begin() + start + s);
        }
        walls.push_back({llabs(area), start, s});
        start += s;
    }
    sort(walls.begin(), walls.end(), [](const Wall& a, const Wall& b) { return a.area > b.area; });
    vector<int> answers;
    for (size_t j = 0; j < px.size(); j++) {
        auto side = [&](int w) { return sideOf(&x[walls[w].from], &y[walls[w].from], walls[w].size, px[j], py[j]); };
        int low = 0, high = walls.size();
        while (low < high) {
            int mid = (low + high) / 2;
            if (side(mid) == 1) low = mid + 1;
            else high = mid;
        }
        if (low < (int)walls.size() && side(low) == 0) answers.push_back(-1);
        else answers.push_back(low);  // viz: lamp
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m;
    vector<int> sizes(m);
    vector<long long> x, y;
    for (int i = 0; i < m; i++) {
        cin >> sizes[i];
        for (int k = 0; k < sizes[i]; k++) {
            long long a, b;
            cin >> a >> b;
            x.push_back(a);
            y.push_back(b);
        }
    }
    cin >> q;
    vector<long long> px(q), py(q);
    for (int i = 0; i < q; i++) cin >> px[i] >> py[i];
    for (int answer : wallsAround(sizes, x, y, px, py)) cout << answer << ' ';
    cout << '\n';
    return 0;
}
