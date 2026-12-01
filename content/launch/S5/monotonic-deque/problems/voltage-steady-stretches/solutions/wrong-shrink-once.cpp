#include <bits/stdc++.h>
using namespace std;

long long countSteady(const vector<int>& v, int d) {
    int n = v.size();
    deque<int> hi, lo;
    int left = 0;
    long long total = 0;
    for (int r = 0; r < n; r++) {
        while (!hi.empty() && v[hi.back()] <= v[r]) hi.pop_back();
        hi.push_back(r);
        while (!lo.empty() && v[lo.back()] >= v[r]) lo.pop_back();
        lo.push_back(r);
        // BUG: if instead of while: drops only one old reading per step, so after a jump
        // the stretch left..r can still be shaky and is counted anyway
        if (v[hi.front()] - v[lo.front()] > d) {
            left++;
            if (hi.front() < left) hi.pop_front();
            if (lo.front() < left) lo.pop_front();
        }
        total += r - left + 1;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> v(n);
    for (auto& x : v) cin >> x;
    cout << countSteady(v, d) << '\n';
    return 0;
}
