#include <bits/stdc++.h>
using namespace std;

// Return the answers to the events of type 3.
vector<long long> cheapestQuotes(int q, const vector<int>& kind, const vector<long long>& x, const vector<long long>& y) {
    vector<long long> xs;
    for (int i = 0; i < q; i++)
        if (kind[i] == 3) xs.push_back(x[i]);
    sort(xs.begin(), xs.end());
    xs.erase(unique(xs.begin(), xs.end()), xs.end());
    int size = xs.size();
    vector<long long> slope(4 * size, 0), base(4 * size, 0), out;
    vector<char> used(4 * size, 0);
    long long addRate = 0, addFee = 0;
    for (int i = 0; i < q; i++) {
        if (kind[i] == 1) {
            long long m = y[i] - addRate, c = x[i] - addFee;
            int node = 1, lo = 0, hi = size - 1;
            while (true) {
                if (!used[node]) {
                    used[node] = 1;
                    slope[node] = m;
                    base[node] = c;  // viz: pin
                    break;
                }
                int mid = (lo + hi) / 2;
                if (m * xs[mid] + c < slope[node] * xs[mid] + base[node]) {
                    swap(m, slope[node]);
                    swap(c, base[node]);
                }
                if (lo == hi) break;
                if (m * xs[lo] + c < slope[node] * xs[lo] + base[node]) {
                    node = 2 * node;
                    hi = mid;
                } else {
                    node = 2 * node + 1;
                    lo = mid + 1;
                }
            }
        } else if (kind[i] == 2) {
            addRate += x[i];
            addFee += y[i];  // viz: hike
        } else {
            long long h = x[i];
            int at = lower_bound(xs.begin(), xs.end(), h) - xs.begin();
            int node = 1, lo = 0, hi = size - 1;
            bool found = false;
            long long best = 0;
            while (used[node]) {
                long long value = slope[node] * h + base[node];
                if (!found || value < best) best = value;
                found = true;
                if (lo == hi) break;
                int mid = (lo + hi) / 2;
                if (at <= mid) {
                    node = 2 * node;
                    hi = mid;
                } else {
                    node = 2 * node + 1;
                    lo = mid + 1;
                }
            }
            int rise = (int)addRate * (int)h;
            out.push_back(found ? best + rise + addFee : -1);
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> kind(q);
    vector<long long> x(q), y(q, 0);
    for (int i = 0; i < q; i++) {
        cin >> kind[i] >> x[i];
        if (kind[i] != 3) cin >> y[i];
    }
    for (long long answer : cheapestQuotes(q, kind, x, y)) cout << answer << '\n';
    return 0;
}
