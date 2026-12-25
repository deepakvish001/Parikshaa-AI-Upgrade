#include <bits/stdc++.h>
using namespace std;

// h holds the heights from left to right. Return the pole numbers (from 1), 0 for none.
vector<int> wirePoles(const vector<int>& h, int d) {
    int n = h.size();
    vector<int> answer(n, 0), stack;
    for (int i = 0; i < n; i++) {
        int need = h[i] + d;
        int low = 0, high = stack.size();
        while (low < high) {
            int mid = (low + high) / 2;
            if (h[stack[mid]] >= need) low = mid + 1;
            else high = mid;
        }
        if (low > 0) answer[i] = stack[low - 1] + 1;
        while (!stack.empty() && h[stack.back()] <= h[i]) stack.pop_back();
        stack.push_back(i);  // viz: push
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    vector<int> answer = wirePoles(h, d);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
