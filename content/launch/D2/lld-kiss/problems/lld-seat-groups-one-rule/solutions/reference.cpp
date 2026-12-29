#include <bits/stdc++.h>
using namespace std;

class SeatFinder {
    vector<vector<bool>> taken;

public:
    explicit SeatFinder(vector<int>& lengths) {
        for (int length : lengths) taken.push_back(vector<bool>(length, false));
    }

    vector<int> seat(int size) {
        for (int r = 0; r < (int)taken.size(); r++) {
            int freeRun = 0;
            for (int s = 0; s < (int)taken[r].size(); s++) {
                freeRun = taken[r][s] ? 0 : freeRun + 1;
                if (freeRun == size) {
                    int first = s - size + 1;
                    for (int i = first; i <= s; i++) taken[r][i] = true;
                    return {r + 1, first + 1, s + 1};
                }
            }
        }
        return {};
    }

    bool giveBack(int row, int seat) {
        if (row > (int)taken.size() || seat > (int)taken[row - 1].size()) return false;
        if (!taken[row - 1][seat - 1]) return false;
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
