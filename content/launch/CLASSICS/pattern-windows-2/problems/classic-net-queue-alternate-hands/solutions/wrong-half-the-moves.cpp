#include <bits/stdc++.h>
using namespace std;

// line is a string of '0' and '1'. Return the smallest cost.
int minSwaps(const string& line) {
    int n = line.size();
    int wrong = 0, best = n;
    for (int i = 0; i < n + n / 2 + 1; i++) {
        if (line[i % n] != "01"[i % 2]) wrong++;  // viz: enter
        if (i >= n && line[i - n] != "01"[(i - n) % 2]) wrong--;
        if (i >= n - 1) best = std::min(best, std::min(wrong, n - wrong));
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    cin >> line;
    cout << minSwaps(line) << '\n';
    return 0;
}
