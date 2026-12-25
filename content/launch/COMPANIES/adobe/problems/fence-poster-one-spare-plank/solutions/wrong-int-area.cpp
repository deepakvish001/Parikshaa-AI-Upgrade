#include <bits/stdc++.h>
using namespace std;

// first[i], second[i]: the first and second index after i with a strictly shorter plank, or n.
static void shorter(const vector<long long>& h, vector<int>& first, vector<int>& second) {
    int n = h.size();
    first.assign(n, n);
    second.assign(n, n);
    vector<int> one, two, moved;
    for (int i = 0; i < n; i++) {
        while (!two.empty() && h[two.back()] > h[i]) second[two.back()] = i, two.pop_back();
        moved.clear();
        while (!one.empty() && h[one.back()] > h[i]) first[one.back()] = i, moved.push_back(one.back()), one.pop_back();
        two.insert(two.end(), moved.rbegin(), moved.rend());
        one.push_back(i);
    }
}

// height[i] is the height of plank i. Return the largest area.
long long biggestPoster(const vector<long long>& height, long long spare) {
    int n = height.size();
    vector<int> right1, right2, back1, back2;
    shorter(height, right1, right2);
    shorter(vector<long long>(height.rbegin(), height.rend()), back1, back2);
    long long best = 0;
    int last = -1, before = -1;
    for (int i = 0; i < n; i++) {
        if (height[i] < spare) before = last, last = i;
        best = max(best, spare * (i - before));
    }
    for (int i = 0; i < n; i++) {
        int left1 = max(n - 1 - back1[n - 1 - i], -1), left2 = max(n - 1 - back2[n - 1 - i], -1);
        int width = right1[i] - left1 - 1;
        if (height[i] <= spare) width = max(right2[i] - left1 - 1, right1[i] - left2 - 1);
        best = max(best, (long long)(int)(height[i] * width));  // viz: plank
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long spare;
    cin >> n >> spare;
    vector<long long> height(n);
    for (auto& x : height) cin >> x;
    cout << biggestPoster(height, spare) << '\n';
    return 0;
}
