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
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
