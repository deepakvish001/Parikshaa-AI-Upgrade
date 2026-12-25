#include <bits/stdc++.h>
using namespace std;

// kind[i] is true for add (name[i], points[i]) and false for cross. Return {name, total}.
pair<string, long long> bestScorer(int q, const vector<bool>& kind, const vector<string>& name,
                                   const vector<int>& points) {
    vector<int> lines;
    for (int i = 0; i < q; i++) {
        if (kind[i]) {
            lines.push_back(i);  // viz: add
        } else if (!lines.empty()) {
            lines.pop_back();  // viz: cross
        }
    }
    map<string, long long> total;
    for (int i : lines) total[name[i]] += points[i];
    pair<string, long long> best = {"none", 0};
    for (auto& [who, value] : total) {
        if (value > best.second) best = {who, value};
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<bool> kind(q);
    vector<string> name(q);
    vector<int> points(q);
    for (int i = 0; i < q; i++) {
        string word;
        cin >> word;
        if (word == "add") {
            kind[i] = true;
            cin >> name[i] >> points[i];
        }
    }
    auto [who, value] = bestScorer(q, kind, name, points);
    cout << who << ' ' << value << '\n';
    return 0;
}
