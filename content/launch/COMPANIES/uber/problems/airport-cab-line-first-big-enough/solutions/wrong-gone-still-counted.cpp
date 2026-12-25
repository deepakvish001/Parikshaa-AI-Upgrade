#include <bits/stdc++.h>
using namespace std;

struct Tree {
    int size;
    vector<int> mx, cnt;
    void put(int p, int value) {
        int i = size + p;
        mx[i] = value;
        cnt[i] = value ? 1 : 0;
        for (i /= 2; i; i /= 2) {
            mx[i] = std::max(mx[2 * i], mx[2 * i + 1]);
            cnt[i] = cnt[2 * i] + cnt[2 * i + 1];
        }
    }
};
// events holds (kind, value). Return one string for each 'R' event.
vector<string> dispatch(const vector<int>& seats, const vector<pair<char, int>>& events) {
    int total = seats.size() + events.size();
    Tree t;
    t.size = 1;
    while (t.size < total) t.size *= 2;
    t.mx.assign(2 * t.size, 0);
    t.cnt.assign(2 * t.size, 0);
    vector<int> place(total + 1, -1), who(t.size, 0);
    int used = 0, number = 0;
    for (int value : seats) {
        place[++number] = used;
        who[used] = number;
        t.put(used++, value);
    }
    vector<string> out;
    for (auto& e : events) {
        char kind = e.first;
        int x = e.second;
        if (kind == 'J') {
            place[++number] = used;  // viz: join
            who[used] = number;
            t.put(used++, x);
        } else if (kind == 'L') {
            if (x <= number && place[x] >= 0) {
                t.put(place[x], -1);  // viz: leave
                place[x] = -1;
            }
        } else if (t.mx[1] < x) {
            out.push_back("-1");  // viz: none
        } else {
            int i = 1, ahead = 0;
            while (i < t.size) {
                i *= 2;
                if (t.mx[i] < x) { ahead += t.cnt[i]; i++; }
            }
            int p = i - t.size, cab = who[p], value = t.mx[i];
            out.push_back(to_string(cab) + " " + to_string(ahead));  // viz: take
            t.put(p, 0);
            place[cab] = used;
            who[used] = cab;
            t.put(used++, value);
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> seats(n);
    for (auto& v : seats) cin >> v;
    vector<pair<char, int>> events(q);
    for (auto& e : events) cin >> e.first >> e.second;
    for (const string& row : dispatch(seats, events)) cout << row << '\n';
    return 0;
}
