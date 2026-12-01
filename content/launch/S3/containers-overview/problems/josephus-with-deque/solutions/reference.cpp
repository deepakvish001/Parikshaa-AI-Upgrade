#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    // The circle is a deque: the front is the child who is counted next.
    // Counting a child who stays = take from the front, put at the back: pop_front + push_back, both O(1).
    deque<int> circle;
    for (int i = 1; i <= n; i++) circle.push_back(i);
    string out;
    while (!circle.empty()) {
        for (int c = 1; c < k; c++) {
            int child = circle.front();
            circle.pop_front();
            circle.push_back(child);   // viz: pass
        }
        int child = circle.front();
        circle.pop_front();
        out += to_string(child) + ' ';   // viz: leave
    }
    out.back() = '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
