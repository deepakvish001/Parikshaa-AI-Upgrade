#include <bits/stdc++.h>
using namespace std;

// board has 6 numbers, row by row; 0 is the empty slot. Return the fewest slides, or -1.
int fewestSlides(const vector<int>& board) {
    string start;
    for (int value : board) start += char('0' + value);
    const vector<vector<int>> near = {{1, 3}, {0, 2, 4}, {1, 5}, {0, 4}, {1, 3, 5}, {2, 4}};
    unordered_map<string, int> slides = {{start, 0}};
    vector<string> order = {start};
    for (size_t head = 0; head < order.size(); head++) {
        string tray = order[head];
        if (tray == "123450") return slides[tray];
        int z = tray.find('0');
        for (int y : near[z]) {
            string after = tray;
            swap(after[z], after[y]);
            if (!slides.count(after)) {
                slides[after] = slides[tray] + 1;  // viz: slide
                order.push_back(after);
            }
        }
    }
    return -1;
}

int main() {
    vector<int> board(6);
    for (int& value : board) cin >> value;
    cout << fewestSlides(board) << '\n';
    return 0;
}
