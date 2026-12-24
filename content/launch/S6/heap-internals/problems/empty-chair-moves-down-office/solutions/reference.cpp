#include <bits/stdc++.h>
using namespace std;

// years[0] is desk 1, who retires. Change the list and return the empty desk number.
int fillChairs(vector<int>& years) {
    int n = years.size(), i = 0;
    while (2 * i + 1 < n) {
        int c = 2 * i + 1;
        if (c + 1 < n && years[c + 1] > years[c]) c++;
        years[i] = years[c];  // viz: up
        i = c;  // viz: gap
    }
    years[i] = 0;
    return i + 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> years(n);
    for (int& v : years) cin >> v;
    cout << fillChairs(years) << '\n';
    for (int v : years) cout << v << ' ';
    cout << '\n';
    return 0;
}
