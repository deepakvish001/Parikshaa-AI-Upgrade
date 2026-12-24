#include <bits/stdc++.h>
using namespace std;

// Return, for each needed length, the piece picked for it (or -1).
vector<int> givePieces(const vector<int>& pieces, const vector<int>& needs) {
    multiset<int> store(pieces.begin(), pieces.end());
    vector<int> answers;
    for (int need : needs) {
        auto it = store.empty() || *store.rbegin() < need ? store.end() : prev(store.end());
        if (it == store.end()) {
            answers.push_back(-1);
            continue;
        }
        int length = *it;
        store.erase(it);
        answers.push_back(length);
        if (length > need) store.insert(length - need);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> pieces(n), needs(q);
    for (int& x : pieces) cin >> x;
    for (int& x : needs) cin >> x;
    for (int answer : givePieces(pieces, needs)) cout << answer << ' ';
    cout << '\n';
    return 0;
}
