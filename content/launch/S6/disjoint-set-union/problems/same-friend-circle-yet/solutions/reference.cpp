#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// events[i] is {t, a, b}. Return "yes"/"no" for each question.
vector<string> sameCircle(int n, const vector<array<int, 3>>& events) {
    vector<int> parent(n + 1), size_(n + 1, 1);
    iota(parent.begin(), parent.end(), 0);
    vector<string> answers;
    for (auto [t, a, b] : events) {
        int ra = root(parent, a), rb = root(parent, b);
        if (t == 1) {
            if (ra != rb) {
                if (size_[ra] < size_[rb]) swap(ra, rb);
                parent[rb] = ra;
                size_[ra] += size_[rb];
            }
            rb = root(parent, b);  // viz: join
        } else {
            answers.push_back(ra == rb ? "yes" : "no");  // viz: ask
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (const string& s : sameCircle(n, events)) cout << s << '\n';
    return 0;
}
