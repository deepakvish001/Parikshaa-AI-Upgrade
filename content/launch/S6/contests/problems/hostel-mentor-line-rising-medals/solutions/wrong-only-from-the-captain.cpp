#include <bits/stdc++.h>
using namespace std;

// medals[i] and mentor[i] belong to student i, for i = 1..n. Return {length, students}.
pair<int, int> risingLine(int n, const vector<int>& medals, const vector<int>& mentor) {
    vector<int> line(n + 1, -1000000);
    line[1] = 1;
    for (int i = 2; i <= n; i++) {
        int boss = mentor[i];
        if (medals[i] > medals[boss]) {
            line[i] = line[boss] + 1;  // viz: grow
        }
    }
    int top = 0, students = 0;
    for (int i = 1; i <= n; i++) {
        if (line[i] > top) top = line[i], students = 0;
        if (line[i] == top) students++;
    }
    return {top, students};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> medals(n + 1, 0), mentor(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> medals[i];
    for (int i = 2; i <= n; i++) cin >> mentor[i];
    auto [top, students] = risingLine(n, medals, mentor);
    cout << top << ' ' << students << '\n';
    return 0;
}
