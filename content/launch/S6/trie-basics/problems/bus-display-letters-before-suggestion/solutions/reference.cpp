#include <bits/stdc++.h>
using namespace std;

vector<int> lettersNeeded(const vector<string>& names, const vector<int>& tickets) {
    int n = names.size();
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (tickets[a] != tickets[b]) return tickets[a] > tickets[b];
        return names[a] < names[b];
    });
    vector<array<int, 26>> nxt(1);
    vector<int> owner(1, order[0]);
    for (int i : order) {
        int node = 0;
        for (char ch : names[i]) {
            int c = ch - 'a';
            if (nxt[node][c] == 0) {
                nxt[node][c] = nxt.size();
                nxt.push_back({});
                owner.push_back(i);
            }
            node = nxt[node][c];
        }
    }
    vector<int> answer;
    for (int i = 0; i < n; i++) {
        int node = 0, typed = 0;
        while (owner[node] != i && typed < (int)names[i].size()) {
            node = nxt[node][names[i][typed] - 'a'];
            typed++;
        }
        answer.push_back(owner[node] == i ? typed : -1);  // viz: show
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> names(n);
    vector<int> tickets(n);
    for (int i = 0; i < n; i++) cin >> names[i] >> tickets[i];
    vector<int> answer = lettersNeeded(names, tickets);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
