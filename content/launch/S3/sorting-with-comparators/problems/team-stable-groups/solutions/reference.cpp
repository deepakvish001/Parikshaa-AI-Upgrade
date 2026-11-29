#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

string nextWord() {
    while (pos < len && buf[pos] <= ' ') pos++;
    size_t start = pos;
    while (pos < len && buf[pos] > ' ') pos++;
    return string(buf + start, pos - start);
}

int nextInt() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt();
    vector<string> name(n), team(n);
    vector<int> rating(n);
    for (int i = 0; i < n; i++) {
        name[i] = nextWord();
        team[i] = nextWord();
        rating[i] = nextInt();
    }
    // Sort 1: by team, then input position. The first player of each run is the team's first player.
    vector<int> byTeam(n);
    iota(byTeam.begin(), byTeam.end(), 0);
    sort(byTeam.begin(), byTeam.end(), [&](int a, int b) {
        if (team[a] != team[b]) return team[a] < team[b];
        return a < b;
    });
    vector<int> first(n);
    int start = 0;
    for (int k = 0; k < n; k++) {
        int i = byTeam[k];
        if (k == 0 || team[i] != team[byTeam[k - 1]]) start = i;
        first[i] = start;   // viz: group
    }
    // Sort 2: the team's first position (small first), then the rating (big first). Players
    // with the same team and rating are "equal" here, and stable_sort keeps their input order.
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    stable_sort(order.begin(), order.end(), [&](int a, int b) {
        if (first[a] != first[b]) return first[a] < first[b];
        return rating[a] > rating[b];
    });   // viz: sort
    string out;
    for (int i : order) {
        out += name[i];
        out += '\n';   // viz: emit
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
