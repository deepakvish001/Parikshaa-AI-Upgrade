#include <bits/stdc++.h>
using namespace std;

// The dry run: the maximum of every window of 3 in 6 1 4 4 2 7 3 5,
// printing the deque (index:value, front first) after every index.
int main() {
    vector<int> a = {6, 1, 4, 4, 2, 7, 3, 5};
    int k = 3, n = a.size();
    deque<int> dq;
    vector<int> maxima;
    cout << "a = 6 1 4 4 2 7 3 5, k = 3\n";
    for (int i = 0; i < n; i++) {
        string line = "i=" + to_string(i) + " a=" + to_string(a[i]) + ":";
        while (!dq.empty() && a[dq.back()] <= a[i]) {
            line += " pop back " + to_string(dq.back()) + ":" + to_string(a[dq.back()]) + ";";
            dq.pop_back();
        }
        dq.push_back(i);
        line += " push;";
        if (dq.front() <= i - k) {
            line += " pop front " + to_string(dq.front()) + ":" + to_string(a[dq.front()]) + " (left the window);";
            dq.pop_front();
        }
        line += " deque";
        for (int j : dq) line += " " + to_string(j) + ":" + to_string(a[j]);
        if (i >= k - 1) {
            line += " -> max of " + to_string(i - k + 1) + ".." + to_string(i) + " = " + to_string(a[dq.front()]);
            maxima.push_back(a[dq.front()]);
        }
        cout << line << "\n";
    }
    cout << "maxima:";
    for (int x : maxima) cout << " " << x;
    cout << "\n";
}
