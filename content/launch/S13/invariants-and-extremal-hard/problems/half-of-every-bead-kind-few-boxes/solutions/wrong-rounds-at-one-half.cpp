#include <bits/stdc++.h>
using namespace std;

// a direction v with sum v[j] * cols[j] = 0 and largest |v[j]| = 1; there are d + 1 columns
vector<double> kernel(const vector<const vector<int>*>& cols, int d) {
    int m = cols.size();
    vector<vector<double>> rows(d, vector<double>(m));
    for (int i = 0; i < d; i++) {
        for (int j = 0; j < m; j++) rows[i][j] = (*cols[j])[i];
    }
    vector<int> place(m), pivots;  // place: the columns, the ones without a pivot from index step on
    iota(place.begin(), place.end(), 0);
    int step = 0;
    for (; step < d; step++) {
        double top = 0;
        int r = -1, c = -1;
        for (int i = step; i < d; i++) {
            for (int j = step; j < m; j++) {
                if (fabs(rows[i][place[j]]) > top) {
                    top = fabs(rows[i][place[j]]);
                    r = i;
                    c = j;
                }
            }
        }
        if (top < 1e-7) break;
        swap(rows[step], rows[r]);
        swap(place[step], place[c]);
        for (int i = step + 1; i < d; i++) {
            double f = rows[i][place[step]] / rows[step][place[step]];
            for (int j = step; j < m; j++) rows[i][place[j]] -= f * rows[step][place[j]];
        }
    }
    vector<double> v(m, 0.0);
    v[place[step]] = 1;
    double most = 1;
    for (int i = step - 1; i >= 0; i--) {
        double sum = 0;
        for (int j = i + 1; j <= step; j++) sum += rows[i][place[j]] * v[place[j]];
        v[place[i]] = -sum / rows[i][place[i]];
        most = max(most, fabs(v[place[i]]));
    }
    for (double& a : v) a /= most;
    return v;
}

// boxes[i][j]: beads of kind j + 1 in box i + 1. Return the numbers of the chosen boxes, from 1.
vector<int> pickBoxes(const vector<vector<int>>& boxes, int d) {
    vector<int> full, none, held;
    vector<double> x;
    for (int i = 0; i < (int)boxes.size(); i++) {
        held.push_back(i);
        x.push_back(0.5);  // viz: box
        if ((int)held.size() <= d) continue;
        vector<const vector<int>*> cols;
        for (int j : held) cols.push_back(&boxes[j]);
        vector<double> v = kernel(cols, d);
        double step = 1e18;
        for (size_t j = 0; j < v.size(); j++) {
            if (v[j] > 0) step = min(step, (1 - x[j]) / v[j]);
            if (v[j] < 0) step = min(step, x[j] / -v[j]);
        }
        vector<int> keep;
        vector<double> left;
        for (size_t j = 0; j < v.size(); j++) {
            double part = x[j] + step * v[j];
            if (part < 1e-12) {
                none.push_back(held[j]);
            } else if (part > 1 - 1e-12) {
                full.push_back(held[j]);
            } else {
                keep.push_back(held[j]);
                left.push_back(part);
            }
        }
        held = keep;
        x = left;
    }
    vector<int> chosen = full.size() <= none.size() ? full : none;
    for (size_t j = 0; j < held.size(); j++) {
        if ((x[j] > 0.5) == (full.size() <= none.size())) chosen.push_back(held[j]);
    }
    for (int& i : chosen) i++;
    sort(chosen.begin(), chosen.end());
    return chosen;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<vector<int>> boxes(n, vector<int>(d));
    for (auto& box : boxes) {
        for (int& b : box) cin >> b;
    }
    vector<int> chosen = pickBoxes(boxes, d);
    cout << chosen.size() << '\n';
    for (int i : chosen) cout << i << ' ';
    cout << '\n';
    return 0;
}
