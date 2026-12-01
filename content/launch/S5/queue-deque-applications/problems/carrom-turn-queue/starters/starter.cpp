#include <bits/stdc++.h>
using namespace std;

// Suggested state: a queue of tickets (player, stamp), and stampOf[x] = the stamp of x's current ticket (0 if not in line).
deque<pair<int, int>> line;
vector<int> stampOf(100001, 0);
int clockNow = 0;

// Player x joins at the back of the turn order.
void joinPlayer(int x) {
    // TODO: your code here
}

// Player x leaves the line (x is in the line). Must not search the line.
void leavePlayer(int x) {
    // TODO: your code here
}

// The front player plays one turn and goes to the back. Return them, or -1 if the line is empty.
int takeTurn() {
    // TODO: your code here
    return -1;
}

// Return the player whose turn is next, or -1 if the line is empty.
int nextPlayer() {
    // TODO: your code here
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
