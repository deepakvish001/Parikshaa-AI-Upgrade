#include <bits/stdc++.h>
using namespace std;

struct Offer {
    long long total;
    int colour, maker;
};

// The two cheapest entries with different keys, among entries whose other feature is not `banned`.
static vector<Offer> twoBest(const vector<Offer>& row, int Offer::*key, int Offer::*skip, int banned) {
    Offer first{-1, 0, 0}, second{-1, 0, 0};
    for (const Offer& item : row) {
        if (item.*skip == banned) continue;
        if (first.total < 0 || item.total < first.total) {
            if (first.total >= 0 && item.*key != first.*key) second = first;
            first = item;
        } else if (item.*key != first.*key && (second.total < 0 || item.total < second.total)) {
            second = item;
        }
    }
    vector<Offer> out;
    if (first.total >= 0) out.push_back(first);
    if (second.total >= 0) out.push_back(second);
    return out;
}

// The offers of station i follow those of station i-1 in colour, maker and cost. Return the smallest total or -1.
long long cheapestLine(int n, const vector<int>& count, const vector<int>& colour, const vector<int>& maker, const vector<int>& cost) {
    vector<Offer> row, next, otherColour, otherMaker;
    int at = 0;
    for (int station = 0; station < n; station++) {
        Offer top{-1, 0, 0};
        if (station > 0 && !row.empty()) {
            top = row[0];
            for (const Offer& item : row)
                if (item.total < top.total) top = item;
            vector<Offer> sorted = row;
            sort(sorted.begin(), sorted.end(), [](const Offer& p, const Offer& q) { return p.total < q.total; });
            if (sorted.size() > 2) sorted.resize(2);
            otherColour.clear();
            otherMaker.clear();
            for (const Offer& item : sorted) {
                if (item.colour != top.colour) otherColour.push_back(item);
                if (item.maker != top.maker) otherMaker.push_back(item);
            }
        }
        next.clear();
        for (int i = at; i < at + count[station]; i++) {
            int c = colour[i], m = maker[i];
            if (station == 0) {
                next.push_back({cost[i], c, m});
                continue;
            }
            if (row.empty()) continue;
            long long found = -1;
            if (c != top.colour && m != top.maker) {
                found = top.total;
            } else if (c == top.colour) {
                for (const Offer& item : otherColour)
                    if (item.maker != m) {
                        found = item.total;
                        break;
                    }
            } else {
                for (const Offer& item : otherMaker)
                    if (item.colour != c) {
                        found = item.total;
                        break;
                    }
            }
            if (found >= 0) next.push_back({found + cost[i], c, m});  // viz: offer
        }
        at += count[station];
        row.swap(next);
    }
    long long answer = -1;
    for (const Offer& item : row)
        if (answer < 0 || item.total < answer) answer = item.total;
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> count(n), colour, maker, cost;
    for (int s = 0; s < n; s++) {
        cin >> count[s];
        for (int i = 0; i < count[s]; i++) {
            int c, m, v;
            cin >> c >> m >> v;
            colour.push_back(c);
            maker.push_back(m);
            cost.push_back(v);
        }
    }
    cout << cheapestLine(n, count, colour, maker, cost) << '\n';
    return 0;
}
