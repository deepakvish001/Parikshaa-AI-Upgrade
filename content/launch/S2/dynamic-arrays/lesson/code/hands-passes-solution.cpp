#include <bits/stdc++.h>
using namespace std;

// Return only the marks that are at least 40, in input order.
vector<int> keepPasses(const vector<int>& marks) {
    vector<int> out;
    for (int m : marks)
        if (m >= 40) out.push_back(m);
    return out;
}

int main() {
    int n;
    cin >> n;
    vector<int> marks(n);
    for (int i = 0; i < n; i++) cin >> marks[i];
    vector<int> p = keepPasses(marks);
    cout << p.size();
    for (int x : p) cout << ' ' << x;
    cout << '\n';
    return 0;
}
