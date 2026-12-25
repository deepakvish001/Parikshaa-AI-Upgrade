#include <bits/stdc++.h>
using namespace std;

struct Lamp {
    long long a, b, g;
    int h;
};

// Lamp i is at (x[i], y[i]) with height h[i]. Return how many lamps are seen.
int countSeen(const vector<long long>& x, const vector<long long>& y, const vector<int>& h) {
    vector<Lamp> lamps;
    for (size_t i = 0; i < x.size(); i++) {
        long long g = __gcd(llabs(x[i]), llabs(y[i]));
        lamps.push_back({x[i] / g, y[i] / g, g, h[i]});
    }
    sort(lamps.begin(), lamps.end(), [](const Lamp& p, const Lamp& q) {
        return make_tuple(p.a, p.b, p.g) < make_tuple(q.a, q.b, q.g);
    });
    int seen = 0, tallest = 0;
    for (size_t i = 0; i < lamps.size(); i++) {
        if (i == 0 || lamps[i].a != lamps[i - 1].a || lamps[i].b != lamps[i - 1].b) tallest = 0;
        if (lamps[i].h > tallest) seen++;
        tallest = tallest > lamps[i].h ? tallest : lamps[i].h;  // viz: look
    }
    return seen;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i] >> h[i];
    cout << countSeen(x, y, h) << '\n';
    return 0;
}
