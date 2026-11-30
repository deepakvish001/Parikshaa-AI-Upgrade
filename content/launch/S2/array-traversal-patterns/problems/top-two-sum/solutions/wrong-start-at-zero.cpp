#include <bits/stdc++.h>
using namespace std;

// Wrong: first and second start at 0 and the loop starts at box 0. When the scores are
// negative, no score beats 0, so the answer is 0 + 0 or one score + 0 instead of the real sum.
long long topTwoSum(const vector<long long>& a) {
    int n = a.size();
    long long first = 0, second = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] > first) {
            second = first;
            first = a[i];
        } else if (a[i] > second) {
            second = a[i];
        }
    }
    return first + second;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << topTwoSum(a) << '\n';
    return 0;
}
