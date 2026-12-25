#include <bits/stdc++.h>
using namespace std;

// kind[i] is 1 (take) or 2 (return), student[i] is who. Return {glasses, most}.
pair<int, int> glassUse(int q, const vector<int>& kind, const vector<int>& student) {
    vector<int> pile, uses, held(100001, 0);
    for (int i = 0; i < q; i++) {
        if (kind[i] == 1) {
            if (pile.empty()) {
                pile.push_back(uses.size());
                uses.push_back(0);
            }
            int g = pile.back();
            pile.pop_back();
            uses[g]++;
            held[student[i]] = g;  // viz: take
        } else {
            pile.push_back(held[student[i]]);  // viz: back
        }
    }
    return {(int)uses.size(), *max_element(uses.begin(), uses.end())};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> kind(q), student(q);
    for (int i = 0; i < q; i++) cin >> kind[i] >> student[i];
    auto [glasses, most] = glassUse(q, kind, student);
    cout << glasses << ' ' << most << '\n';
    return 0;
}
