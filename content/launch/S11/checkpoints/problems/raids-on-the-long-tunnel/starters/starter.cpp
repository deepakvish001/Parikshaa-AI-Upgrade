#include <bits/stdc++.h>
using namespace std;

struct Block {
    long long a, b, size;  // left = a + now, right = b - now, unless that side is a wall
    int born, speed;
    bool wallLeft, wallRight;
};

// Raid i happens at minute t[i] on cells l[i]..r[i]. Return the q counts.
vector<long long> hidingPlaces(int w, const vector<int>& t, const vector<int>& l, const vector<int>& r) {
    // TODO: your code here
    return vector<long long>(t.size(), 0);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
