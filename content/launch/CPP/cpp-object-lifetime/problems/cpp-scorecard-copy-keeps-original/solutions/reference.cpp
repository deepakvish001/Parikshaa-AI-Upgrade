#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class ScoreCard {
    int overs;
    int* runs;

public:
    static int sheets;
    ScoreCard(const vector<int>& values) : overs(values.size()), runs(new int[values.size()]) {
        for (int i = 0; i < overs; i++) runs[i] = values[i];
        ++sheets;
    }
    ScoreCard(const ScoreCard& other) : overs(other.overs), runs(new int[other.overs]) {
        for (int i = 0; i < overs; i++) runs[i] = other.runs[i];
        ++sheets;
    }
    ~ScoreCard() {
        delete[] runs;
        --sheets;
    }
    ScoreCard& operator=(const ScoreCard&) = delete;
    void add(int p, int x) { runs[p] += x; }
    long long total() const {
        long long s = 0;
        for (int i = 0; i < overs; i++) s += runs[i];
        return s;
    }
};
int ScoreCard::sheets = 0;

void tryOut(ScoreCard copy, const ScoreCard& original, int p, int x) {
    copy.add(p, x);
    cout << copy.total() << ' ' << original.total() << ' ' << ScoreCard::sheets << '\n';
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<unique_ptr<ScoreCard>> cards;
    for (int i = 0; i < n; i++) {
        int k;
        cin >> k;
        vector<int> values(k);
        for (int& v : values) cin >> v;
        cards.emplace_back(new ScoreCard(values));
    }
    while (q--) {
        string c;
        int i, p = 0, x = 0;
        cin >> c >> i;
        if (c == "try" || c == "edit") cin >> p >> x;
        i--;
        if (!cards[i]) cout << "no\n";
        else if (c == "try") tryOut(*cards[i], *cards[i], p - 1, x);
        else if (c == "dup") {
            cards.emplace_back(new ScoreCard(*cards[i]));
            cout << cards.size() << ' ' << ScoreCard::sheets << '\n';
        } else if (c == "edit") {
            cards[i]->add(p - 1, x);
            cout << cards[i]->total() << '\n';
        } else {
            cards[i].reset();
            cout << ScoreCard::sheets << '\n';
        }
    }
    return 0;
}
