#include <bits/stdc++.h>
using namespace std;

long long mostFun(const vector<int>& a, const vector<int>& b) {
    long long music = 0, comedy = 0;
    for (size_t i = 0; i < a.size(); i++) {
        long long nextMusic = max(music + a[i], comedy);
        comedy = max(comedy + b[i], music);
        music = nextMusic;  // viz: minute
    }
    return (int)max(music, comedy);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    cout << mostFun(a, b) << '\n';
    return 0;
}
