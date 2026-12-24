#include <bits/stdc++.h>
using namespace std;

// events holds {word, value}. Return {parcels, room left} for every bus.
vector<pair<int, int>> loadBuses(const vector<pair<string, int>>& events) {
    multiset<int> waiting;
    vector<pair<int, int>> answers;
    for (const auto& [word, value] : events) {
        if (word == "parcel") {
            waiting.insert(value);
            continue;
        }
        int room = value, taken = 0;
        while (true) {
            auto it = waiting.upper_bound(room);  // viz: pick
            if (it == waiting.begin()) break;
            --it;
            room -= *it;
            waiting.erase(it);
            taken++;
        }
        answers.push_back({taken, room});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<pair<string, int>> events(q);
    for (auto& [word, value] : events) cin >> word >> value;
    for (const auto& [taken, room] : loadBuses(events)) cout << taken << ' ' << room << '\n';
    return 0;
}
