#include <bits/stdc++.h>
using namespace std;

// Bug (speed): keeps the circle in a vector and moves the front child to the back with
// push_back(front) + erase(begin()). erase(begin()) shifts every other child 1 slot left: O(n).
// There are about n * k counts, so this is about n^2 * k / 2 = 5 * 10^10 moves for n = 10^5, k = 10.
int main() {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    vector<int> circle;
    for (int i = 1; i <= n; i++) circle.push_back(i);
    string out;
    while (!circle.empty()) {
        for (int c = 1; c < k; c++) {
            circle.push_back(circle.front());
            circle.erase(circle.begin());
        }
        out += to_string(circle.front()) + ' ';
        circle.erase(circle.begin());
    }
    out.back() = '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
