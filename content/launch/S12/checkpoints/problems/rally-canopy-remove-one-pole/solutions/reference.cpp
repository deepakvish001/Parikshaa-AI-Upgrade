#include <bits/stdc++.h>
using namespace std;

// x[i], h[i] describe pole i+1. Return {pole number, twice the area}.
pair<int, long long> removePole(const vector<long long>& x, const vector<long long>& h) {
    int n = x.size();
    auto add = [&](vector<int>& st, int i) {
        while (st.size() > 1) {
            int p = st[st.size() - 2], q = st.back();
            if ((x[q] - x[p]) * (h[i] - h[p]) - (h[q] - h[p]) * (x[i] - x[p]) < 0) break;
            st.pop_back();
        }
        st.push_back(i);
    };
    auto edge = [&](int p, int q) { return (x[q] - x[p]) * (h[p] + h[q]); };
    auto wall = [&](const vector<int>& st) {
        long long s = 0;
        for (size_t i = 1; i < st.size(); i++) s += edge(st[i - 1], st[i]);
        return s;
    };
    vector<int> hull;
    for (int i = 0; i < n; i++) {
        add(hull, i);  // viz: push
    }
    long long total = wall(hull), best = LLONG_MAX;
    int pole = 0;
    vector<char> corner(n, 0);
    for (int i : hull) corner[i] = 1;
    for (int i = 1; i < n - 1; i++)
        if (!corner[i]) {
            best = total;
            pole = i + 1;
            break;
        }
    for (size_t c = 1; c + 1 < hull.size(); c++) {
        int left = hull[c - 1], gone = hull[c], right = hull[c + 1];
        vector<int> part = {left};
        for (int i = left + 1; i <= right; i++)
            if (i != gone) add(part, i);
        long long value = total - edge(left, gone) - edge(gone, right) + wall(part);
        if (value < best || (value == best && gone + 1 < pole)) {
            best = value, pole = gone + 1;  // viz: better
        }
    }
    return {pole, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), h(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> h[i];
    auto [pole, value] = removePole(x, h);
    cout << pole << ' ' << value << '\n';
    return 0;
}
