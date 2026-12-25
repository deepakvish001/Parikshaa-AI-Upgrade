#include <bits/stdc++.h>
using namespace std;

// events[i] happens at minute i + 1: {e, {a, b, c}} is a card, {0, signals} is a wish.
vector<int> lastMinutes(int n, const vector<pair<int, vector<int>>>& events) {
    typedef bitset<3001> Row;
    vector<Row> row(n + 1);
    vector<int> until(n + 1, 0), answers;
    int now = 0;
    for (auto& [life, signals] : events) {
        now++;
        Row left;
        for (int s : signals) left[s] = 1;
        int p = left._Find_first();
        if (life) {
            int e = life;
            while (p <= n) {
                if (until[p] < now) {  // viz: card
                    row[p] = left;
                    until[p] = e;
                    break;
                }
                if (until[p] < e) {
                    row[p] = left;
                    until[p] = e;
                    break;
                }
                left ^= row[p];
                p = left._Find_next(p);
            }
            continue;
        }
        int last = 1000000000;
        while (p <= n) {
            if (until[p] < now) {  // viz: wish
                last = 0;
                break;
            }
            last = min(last, until[p]);
            left ^= row[p];
            p = left._Find_next(p);
        }
        answers.push_back(last);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, vector<int>>> events(q);
    for (auto& [e, signals] : events) {
        int what, x;
        cin >> what >> x;
        e = what == 1 ? x : 0;
        signals.resize(what == 1 ? 3 : x);
        for (int& s : signals) cin >> s;
    }
    for (int minute : lastMinutes(n, events)) cout << minute << '\n';
    return 0;
}
