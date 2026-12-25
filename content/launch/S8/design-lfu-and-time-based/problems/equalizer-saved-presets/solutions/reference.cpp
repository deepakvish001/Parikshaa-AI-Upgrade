#include <bits/stdc++.h>
using namespace std;

class Equalizer {
    vector<vector<pair<int, int>>> history;  // (first preset, level)
    int saved = 0;

public:
    Equalizer(int n) : history(n + 1, vector<pair<int, int>>{{0, 0}}) {}
    int moveSlider(int slider, int level) {
        auto& h = history[slider];
        int old = h.back().second;
        if (h.back().first == saved) h.back().second = level;
        else h.push_back({saved, level});
        return old;  // viz: move
    }
    int savePreset() {
        int number = saved++;  // viz: save
        return number;
    }
    int levelIn(int preset, int slider) {
        auto& h = history[slider];
        auto it = upper_bound(h.begin(), h.end(), make_pair(preset, INT_MAX));
        int found = prev(it)->second;
        return found;  // viz: ask
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    Equalizer eq(n);
    while (q--) {
        char op;
        cin >> op;
        if (op == 'S') cout << eq.savePreset() << '\n';
        else {
            int a, b;
            cin >> a >> b;
            cout << (op == 'M' ? eq.moveSlider(a, b) : eq.levelIn(a, b)) << '\n';
        }
    }
    return 0;
}
