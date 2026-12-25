#include <bits/stdc++.h>
using namespace std;

pair<long long, int> busiestBox(const string& s) {
    int n = s.size();
    string t = "#";
    for (char c : s) {
        t += c;
        t += '#';
    }
    int m = t.size();
    vector<int> d(m, 0);
    vector<long long> change(n + 3, 0);
    int left = 0, right = -1;
    for (int i = 0; i < m; i++) {
        int k = i > right ? 0 : min(d[left + right - i], right - i);
        while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;
        d[i] = k;
        if (i + k > right) left = i - k, right = i + k;
        int first = (i - k) / 2, last = first + k - 1, half = (k + 1) / 2;
        for (int j = 0; j < half; j++) {
            change[first + j] += 1;
            change[first + j + 1] -= 1;
            change[last - j + 1] -= 1;
            change[last - j + 2] += 1;
        }
    }
    long long slope = 0, load = 0, best = 0;
    int boxes = 0;
    for (int x = 0; x < n; x++) {
        slope += change[x];
        load += slope;
        if (load > best) best = load, boxes = 0;
        if (load == best) boxes++;
    }
    return {best, boxes};
}

int main() {
    string s;
    cin >> s;
    auto [best, boxes] = busiestBox(s);
    cout << best << ' ' << boxes << '\n';
    return 0;
}
