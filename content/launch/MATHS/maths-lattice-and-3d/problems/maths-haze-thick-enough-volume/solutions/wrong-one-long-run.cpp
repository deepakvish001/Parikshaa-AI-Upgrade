#include <bits/stdc++.h>
using namespace std;

// boxes[i] = {x1, y1, z1, x2, y2, z2}. Return the volume inside at least k boxes.
long long thickVolume(const vector<array<int, 6>>& boxes, int k) {
    vector<int> xs, zs;
    vector<array<int, 3>> ends;  // y, step, box
    for (int i = 0; i < (int)boxes.size(); i++) {
        const auto& b = boxes[i];
        xs.push_back(b[0]);
        xs.push_back(b[3]);
        zs.push_back(b[2]);
        zs.push_back(b[5]);
        ends.push_back({b[1], 1, i});
        ends.push_back({b[4], -1, i});
    }
    sort(xs.begin(), xs.end());
    xs.erase(unique(xs.begin(), xs.end()), xs.end());
    sort(zs.begin(), zs.end());
    zs.erase(unique(zs.begin(), zs.end()), zs.end());
    sort(ends.begin(), ends.end());
    long long total = 0;
    for (int m = 0; m + 1 < (int)zs.size(); m++) {
        vector<array<int, 4>> slab;  // y, step, left, right
        for (auto& e : ends) {
            const auto& b = boxes[e[2]];
            if (b[2] <= zs[m] && zs[m + 1] <= b[5]) slab.push_back({e[0], e[1], b[0], b[3]});
        }
        long long area = 0;
        for (int j = 0; j + 1 < (int)xs.size(); j++) {
            int open = 0, first = -1, last = 0;
            long long length = 0;
            for (auto& e : slab) {
                if (e[2] <= xs[j] && xs[j + 1] <= e[3]) {
                    if (open >= k) last = e[0];
                    open += e[1];
                    if (open >= k && first < 0) first = e[0];
                }
            }
            if (first >= 0) length = last - first;
            area += length * (xs[j + 1] - xs[j]);
        }
        total += area * (zs[m + 1] - zs[m]);  // viz: slab
    }
    return total;
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<array<int, 6>> boxes(n);
    for (auto& b : boxes)
        for (int& v : b) cin >> v;
    cout << thickVolume(boxes, k) << '\n';
    return 0;
}
