#include <bits/stdc++.h>
using namespace std;

// Bug: moves k children to the back before taking the front one. The child on count k is moved
// away too, so the child on count k + 1 leaves: the count starts from the wrong person.
int main() {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    deque<int> circle;
    for (int i = 1; i <= n; i++) circle.push_back(i);
    string out;
    while (!circle.empty()) {
        for (int c = 1; c <= k; c++) {
            circle.push_back(circle.front());
            circle.pop_front();
        }
        out += to_string(circle.front()) + ' ';
        circle.pop_front();
    }
    out.back() = '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
