#include <bits/stdc++.h>
using namespace std;

class LiveScores {
    struct Entry {
        int score, ends;
        list<int>::iterator inUsed, inSaved;
    };
    int capacity, life;
    list<int> used, saved;  // oldest at the front
    unordered_map<int, Entry> entries;

    void drop(int match) {
        auto it = entries.find(match);
        used.erase(it->second.inUsed);
        saved.erase(it->second.inSaved);
        entries.erase(it);
    }
    void dropStale(int t) {
        while (!saved.empty() && entries[saved.front()].ends <= t) drop(saved.front());
    }

public:
    LiveScores(int capacity, int life) : capacity(capacity), life(life) {}
    void save(int t, int match, int score) {
        dropStale(t);
        if (entries.count(match)) drop(match);
        else if ((int)entries.size() == capacity) drop(used.front());
        used.push_back(match);
        saved.push_back(match);
        entries[match] = {score, t + life, std::prev(used.end()), std::prev(saved.end())};  // viz: save
    }
    int read(int t, int match) {
        dropStale(t);
        auto it = entries.find(match);
        if (it == entries.end()) return -1;
        used.splice(used.end(), used, it->second.inUsed);  // viz: read
        return it->second.score;
    }
    int alive(int t) {
        dropStale(t);
        return entries.size();  // viz: alive
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int capacity, life, q;
    cin >> capacity >> life >> q;
    LiveScores app(capacity, life);
    while (q--) {
        char op;
        int t, match, score;
        cin >> op >> t;
        if (op == 'C') cout << app.alive(t) << '\n';
        else if (op == 'R') {
            cin >> match;
            cout << app.read(t, match) << '\n';
        } else {
            cin >> match >> score;
            app.save(t, match, score);
        }
    }
    return 0;
}
