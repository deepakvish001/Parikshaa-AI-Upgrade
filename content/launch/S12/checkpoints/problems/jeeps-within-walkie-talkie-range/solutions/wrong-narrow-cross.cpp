#include <bits/stdc++.h>
using namespace std;

struct Jeep {
    long long x, y;
    vector<array<long long, 3>> legs;  // {t, vx, vy}
};

// Return the total time during which the two jeeps are within reach of each other.
double talkTime(long long reach, const Jeep& first, const Jeep& second) {
    const auto& a = first.legs;
    const auto& b = second.legs;
    long long px = second.x - first.x, py = second.y - first.y;
    size_t i = 0, j = 0;
    long long leftA = a[0][0], leftB = b[0][0];
    double total = 0;
    while (i < a.size() || j < b.size()) {
        long long step = min(i < a.size() ? leftA : 1000000000LL, j < b.size() ? leftB : 1000000000LL);
        long long vx = (j < b.size() ? b[j][1] : 0) - (i < a.size() ? a[i][1] : 0);
        long long vy = (j < b.size() ? b[j][2] : 0) - (i < a.size() ? a[i][2] : 0);
        long long speed = vx * vx + vy * vy;
        if (speed == 0) {
            if (px * px + py * py <= reach * reach) total += step;
        } else {
            int cross = px * vy - py * vx;
            long long room = speed * reach * reach - (long long)(cross * cross);
            if (room > 0) {
                double middle = -(double)(px * vx + py * vy);
                double root = sqrt((double)room);
                double low = max(0.0, (middle - root) / speed);
                double high = min((double)step, (middle + root) / speed);
                total += max(0.0, high - low);
            }
        }
        px += vx * step, py += vy * step;  // viz: piece
        if (i < a.size()) {
            leftA -= step;
            if (leftA == 0) {
                i++;
                leftA = i < a.size() ? a[i][0] : 0;
            }
        }
        if (j < b.size()) {
            leftB -= step;
            if (leftB == 0) {
                j++;
                leftB = j < b.size() ? b[j][0] : 0;
            }
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long reach;
    cin >> reach;
    Jeep jeeps[2];
    for (Jeep& jeep : jeeps) {
        int count;
        cin >> jeep.x >> jeep.y >> count;
        jeep.legs.resize(count);
        for (auto& leg : jeep.legs) cin >> leg[0] >> leg[1] >> leg[2];
    }
    cout << fixed << setprecision(6) << talkTime(reach, jeeps[0], jeeps[1]) << '\n';
    return 0;
}
