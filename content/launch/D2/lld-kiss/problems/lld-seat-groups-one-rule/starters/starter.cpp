#include <bits/stdc++.h>
using namespace std;

class SeatFinder {
    vector<vector<bool>> taken;

public:
    explicit SeatFinder(vector<int>& lengths) {
        for (int n : lengths) taken.push_back(vector<bool>(n, false));
    }

    vector<int> seat(int size) {
        for (int r = 0; r < (int)taken.size(); r++) {
            vector<bool>& t = taken[r];
            int n = t.size();
            if (size == 1) {
                for (int s = 0; s < n; s++) {
                    if (!t[s]) {
                        t[s] = true;
                        return {r + 1, s + 1, s + 1};
                    }
                }
            } else if (size == 2) {
                for (int s = 0; s < n - 1; s++) {
                    if (!t[s] && !t[s + 1]) {
                        t[s] = t[s + 1] = true;
                        return {r + 1, s + 1, s + 2};
                    }
                }
            } else if (size == 3) {
                for (int s = 1; s < n - 1; s++) {
                    if (!t[s - 1] && !t[s] && !t[s + 1]) {
                        t[s - 1] = t[s] = t[s + 1] = true;
                        return {r + 1, s, s + 2};
                    }
                }
            } else if (size == 4) {
                for (int s = 0; s < n - 3; s++) {
                    if (!t[s] && !t[s + 1] && !t[s + 2] && !t[s + 3]) {
                        t[s] = t[s + 1] = t[s + 2] = t[s + 3] = true;
                        return {r + 1, s + 1, s + 4};
                    }
                }
            } else if (size == n) {
                bool empty = true;
                for (bool x : t) if (x) empty = false;
                if (empty) {
                    t.assign(n, true);
                    return {r + 1, 1, n};
                }
            }
        }
        return {}; // TODO
    }

    bool giveBack(int row, int seat) {
        if (row > (int)taken.size() || seat > (int)taken[row - 1].size() || !taken[row - 1][seat - 1]) return false;
        taken[row - 1][seat - 1] = false;
        return true;
    }

    vector<int> freeSeats() const {
        vector<int> free;
        for (const auto& row : taken) free.push_back(std::count(row.begin(), row.end(), false));
        return free;
    }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    unique_ptr<SeatFinder> finder;
    while (q--) {
        string command;
        int a, b;
        cin >> command;
        if (command == "hall") {
            cin >> a;
            vector<int> lengths(a);
            for (int& x : lengths) cin >> x;
            finder = make_unique<SeatFinder>(lengths);
            lengths.assign(a, 0);
        } else if (command == "back") {
            cin >> a >> b;
            cout << (finder->giveBack(a, b) ? "freed" : "refused") << "\n";
        } else {
            vector<int> answer;
            if (command == "seat") {
                cin >> a;
                answer = finder->seat(a);
            } else {
                answer = finder->freeSeats();
            }
            string list;
            for (int x : answer) list += (list.empty() ? "" : " ") + to_string(x);
            cout << (list.empty() ? "-" : list) << "\n";
        }
    }
}
