#include <bits/stdc++.h>
using namespace std;

vector<int> kthLargest(const vector<int>& a, const vector<int>& b, const vector<long long>& ks) {
    int top = 1;
    for (int x : a) if (x > top) top = x;
    for (int y : b) if (y > top) top = y;
    vector<int> inA(top + 1, 0), inB(top + 1, 0);
    for (int x : a) inA[x]++;
    for (int y : b) inB[y]++;
    vector<long long> exact(top + 1, 0), above(top + 2, 0);
    for (int d = top; d >= 1; d--) {
        long long fromA = 0, fromB = 0, bigger = 0;
        for (int v = d; v <= top; v += d) {
            fromA += inA[v];
            fromB += inB[v];
            bigger += exact[v];
        }
        exact[d] = (int)fromA * (int)fromB - bigger;
        above[d] = above[d + 1] + exact[d];  // viz: count
    }
    vector<int> answers;
    for (long long k : ks) {
        int low = 1, high = top;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            if (above[mid] >= k) low = mid;
            else high = mid - 1;
        }
        answers.push_back(low);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> a(n), b(m);
    for (int& v : a) cin >> v;
    for (int& v : b) cin >> v;
    vector<long long> ks(q);
    for (long long& v : ks) cin >> v;
    for (int v : kthLargest(a, b, ks)) cout << v << '\n';
    return 0;
}
