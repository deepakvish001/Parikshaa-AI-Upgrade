#include <bits/stdc++.h>
using namespace std;

// names[i] and score[i] describe place i. Return one number per place.
vector<int> lettersNeeded(int k, const vector<string>& names, const vector<int>& score) {
    int n = names.size();
    vector<int> order(n), answer(n, -1);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (score[a] != score[b]) return score[a] > score[b];
        return names[a] < names[b];
    });
    vector<array<int, 26>> child(1);
    child[0].fill(0);
    vector<int> cnt(1, 0);
    for (int i : order) {
        int node = 0, best = -1;
        if (cnt[0] < k) best = 0;
        cnt[0]++;
        for (int depth = 1; depth <= (int)names[i].size(); depth++) {
            int c = names[i][depth - 1] - 'a';
            if (!child[node][c]) {
                child[node][c] = child.size();
                array<int, 26> empty;
                empty.fill(0);
                child.push_back(empty);
                cnt.push_back(0);
            }
            node = child[node][c];
            if (best < 0 && cnt[node] < k) best = depth;
            cnt[node]++;
        }
        answer[i] = best;  // viz: done
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<string> names(n);
    vector<int> score(n);
    for (int i = 0; i < n; i++) cin >> names[i] >> score[i];
    for (int x : lettersNeeded(k, names, score)) cout << x << ' ';
    cout << '\n';
    return 0;
}
