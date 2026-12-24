#include <bits/stdc++.h>
using namespace std;

// Return one value for each match.
vector<long long> bestStreaks(const vector<int>& points, long long fee) {
    long long plain = 0, shielded = -1000000000000000000LL;
    vector<long long> answer;
    for (int p : points) {
        long long wasPlain = plain, wasShielded = shielded;
        plain = max<long long>(p, wasPlain + p);
        shielded = max(wasShielded + p, max(wasPlain, 0LL) - fee);
        answer.push_back(max(plain, shielded));  // viz: match
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long fee;
    cin >> n >> fee;
    vector<int> points(n);
    for (int& p : points) cin >> p;
    for (long long v : bestStreaks(points, fee)) cout << v << ' ';
    cout << '\n';
    return 0;
}
