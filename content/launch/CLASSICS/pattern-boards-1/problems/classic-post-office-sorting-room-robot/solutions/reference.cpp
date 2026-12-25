#include <bits/stdc++.h>
using namespace std;

int R_, C_, rowAt, colAt, facingNow, homeRow, homeCol, homeFacing;
long long calls = 0, callLimit = 0;
vector<string> grid_;
set<pair<int, int>> cleanedCells;
const int DR[4] = {-1, 0, 1, 0};
const int DC[4] = {0, 1, 0, -1};

void usedCall() {
    if (++calls > callLimit) {
        cout << "Too many questions" << endl;
        exit(0);
    }
}

bool robotMove() {
    usedCall();
    int a = rowAt + DR[facingNow], b = colAt + DC[facingNow];
    if (a < 0 || a >= R_ || b < 0 || b >= C_ || grid_[a][b] != '.') return false;
    rowAt = a;
    colAt = b;
    return true;
}

void robotTurnLeft() {
    usedCall();
    facingNow = (facingNow + 3) % 4;
}

void robotTurnRight() {
    usedCall();
    facingNow = (facingNow + 1) % 4;
}

void robotClean() {
    usedCall();
    cleanedCells.insert({rowAt, colAt});
}

set<pair<int, int>> seen;

void visit(int r, int c, int facing) {
    seen.insert({r, c});
    robotClean();  // viz: clean
    for (int k = 0; k < 4; k++) {
        int nr = r + DR[facing], nc = c + DC[facing];
        if (!seen.count({nr, nc}) && robotMove()) {
            visit(nr, nc, facing);
            robotTurnLeft();
            robotTurnLeft();
            robotMove();
            robotTurnLeft();
            robotTurnLeft();
        }
        robotTurnRight();
        facing = (facing + 1) % 4;
    }
}

// Use only robotMove, robotTurnLeft, robotTurnRight and robotClean.
void cleanRoom() {
    visit(0, 0, 0);
}

int main() {
    cin >> R_ >> C_ >> rowAt >> colAt >> facingNow;
    rowAt--;
    colAt--;
    grid_.resize(R_);
    for (auto& line : grid_) cin >> line;
    homeRow = rowAt;
    homeCol = colAt;
    homeFacing = facingNow;
    callLimit = 20LL * R_ * C_ + 20;
    cleanRoom();
    bool home = rowAt == homeRow && colAt == homeCol && facingNow == homeFacing;
    cout << cleanedCells.size() << ' ' << (home ? "YES" : "NO") << '\n';
    return 0;
}
