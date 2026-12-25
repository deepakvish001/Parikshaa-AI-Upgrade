#include <bits/stdc++.h>
using namespace std;

// book is the issue log. Return {length, start}, start counted from 1.
pair<int, int> longestRun(int n, int k, const vector<int>& book) {
    vector<int> inside(100001, 0);
    int repeats = 0, left = 0, best = 0, at = 0;
    for (int right = 0; right < n; right++) {
        if (inside[book[right]] > 0) repeats++;
        inside[book[right]]++;  // viz: add
        while (inside[book[right]] > k + 1) {
            inside[book[left]]--;
            if (inside[book[left]] > 0) repeats--;
            left++;  // viz: drop
        }
        if (right - left + 1 > best) {
            best = right - left + 1;
            at = left + 1;
        }
    }
    return {best, at};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> book(n);
    for (int& b : book) cin >> b;
    auto [length, start] = longestRun(n, k, book);
    cout << length << ' ' << start << '\n';
    return 0;
}
