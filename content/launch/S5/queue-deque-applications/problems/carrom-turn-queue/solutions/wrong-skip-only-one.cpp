#include <bits/stdc++.h>
using namespace std;

// The turn order is a queue of tickets (player, stamp). A player who leaves is not searched for:
// their stamp is cleared, and their old ticket is thrown away later, when it reaches the front.
// stampOf[x] is the stamp of x's current ticket, or 0 if x is not in the line.
deque<pair<int, int>> line;
vector<int> stampOf(100001, 0);
int clockNow = 0;

void joinPlayer(int x) {
    clockNow++;
    stampOf[x] = clockNow;
    line.push_back({x, clockNow});
}

void leavePlayer(int x) {
    stampOf[x] = 0;
}

void cleanFront() {
    // Throw away tickets at the front that no longer belong to a player in the line.
    // Mistake: if instead of while, so only one old ticket is thrown away; a second one in a row is played.
    if (!line.empty() && stampOf[line.front().first] != line.front().second) {
        line.pop_front();
    }
}

int takeTurn() {
    // The front player plays and goes to the back with the same ticket. Return them, or -1 if nobody is there.
    cleanFront();
    if (line.empty()) return -1;
    pair<int, int> t = line.front();
    line.pop_front();
    line.push_back(t);
    return t.first;
}

int nextPlayer() {
    cleanFront();
    return line.empty() ? -1 : line.front().first;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        string op;
        cin >> op;
        if (op == "J" || op == "L") {
            int x;
            cin >> x;
            if (op == "J") joinPlayer(x);
            else leavePlayer(x);
        } else {
            int x = (op == "T" ? takeTurn() : nextPlayer());
            out += (x == -1 ? string("EMPTY") : to_string(x));
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
