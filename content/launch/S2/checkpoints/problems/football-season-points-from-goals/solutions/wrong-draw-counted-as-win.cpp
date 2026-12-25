#include <bits/stdc++.h>
using namespace std;

int seasonPoints(const vector<int>& our, const vector<int>& their) {
    int points = 0;
    for (size_t i = 0; i < our.size(); i++) {
        if (our[i] >= their[i]) points += 3;  // viz: match
        else if (our[i] == their[i]) points += 1;
    }
    return points;
}

int main() {
    int n;
    cin >> n;
    vector<int> our(n), their(n);
    for (int& x : our) cin >> x;
    for (int& x : their) cin >> x;
    cout << seasonPoints(our, their) << '\n';
    return 0;
}
