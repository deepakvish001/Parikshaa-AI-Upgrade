#include <bits/stdc++.h>
using namespace std;

struct Note {
    int u, v;
    long long w;
};

// Each note says time[u] - time[v] = w. Return the number of D-pairs after each note.
vector<long long> knownPairs(int n, long long d, const vector<Note>& notes) {
    // TODO: your code here
    return vector<long long>(notes.size(), 0);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
