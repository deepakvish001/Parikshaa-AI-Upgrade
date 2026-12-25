#include <bits/stdc++.h>
using namespace std;

struct Ray {
    long long x, y, w;
};

static int half(const Ray& a) { return a.y < 0 || (a.y == 0 && a.x < 0); }

static bool earlier(const Ray& a, const Ray& b) {
    if (half(a) != half(b)) return half(a) < half(b);
    return a.x * b.y - a.y * b.x > 0;
}

long long bestTwoBeams(vector<Ray> planes) {
    sort(planes.begin(), planes.end(), earlier);
    vector<Ray> rays;
    for (const Ray& p : planes) {
        if (!rays.empty() && !earlier(rays.back(), p)) rays.back().w += p.w;
        else rays.push_back(p);
    }
    int k = rays.size(), r = 0;
    vector<int> reach(2 * k);
    for (int i = 0; i < 2 * k; i++) {
        r = std::max(r, i);
        const Ray& u = rays[i % k];
        while (r + 1 < i + k && r + 1 < (i < k ? k : 2 * k)) {
            const Ray& v = rays[(r + 1) % k];
            if (u.x * v.y - u.y * v.x < 0 || u.x * v.x + u.y * v.y < 0) break;
            r++;
        }
        reach[i] = r;
    }
    vector<long long> before(3 * k + 1, 0), weight(2 * k);
    for (int i = 0; i < 3 * k; i++) before[i + 1] = before[i] + rays[i % k].w;
    for (int i = 0; i < 2 * k; i++) weight[i] = before[reach[i] + 1] - before[i];
    deque<int> window;
    int pushed = 0, cut = 0;
    long long best = 0;
    for (int i = 0; i < k; i++) {
        int start = reach[i] + 1, end = i + k - 1;
        long long second = 0;
        if (start <= end) {
            cut = std::max(cut, start);
            while (cut <= end && reach[cut] <= end) cut++;
            pushed = std::max(pushed, start);
            for (; pushed < cut; pushed++) {
                while (!window.empty() && weight[window.back()] <= weight[pushed]) window.pop_back();
                window.push_back(pushed);
            }
            while (!window.empty() && window.front() < start) window.pop_front();
            if (!window.empty()) second = weight[window.front()];
            if (cut <= end) second = std::max(second, before[end + 1] - before[cut]);
        }
        best = std::max(best, weight[i] + second);  // viz: beam
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Ray> planes(n);
    for (Ray& p : planes) cin >> p.x >> p.y >> p.w;
    cout << bestTwoBeams(planes) << '\n';
    return 0;
}
