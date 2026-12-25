#include <bits/stdc++.h>
using namespace std;

static vector<long long> lostAt, weight;
static vector<int> firstBy;
static vector<char> manyBy;
static const long long UNBEATEN = LLONG_MAX;
static int asked = 0, limitQ = 0, mood = 0;

int ask(int x, int y) {
    if (++asked > limitQ) {
        puts("Too many questions");
        exit(0);
    }
    int winner;
    if (lostAt[x] == UNBEATEN && lostAt[y] == UNBEATEN) {
        if (weight[x] != weight[y]) winner = weight[x] > weight[y] ? x : y;
        else winner = mood ? max(x, y) : min(x, y);
        weight[winner] += weight[x + y - winner];
    } else if (lostAt[x] == UNBEATEN || lostAt[y] == UNBEATEN) {
        winner = lostAt[x] == UNBEATEN ? x : y;
    } else {
        winner = lostAt[x] > lostAt[y] ? x : y;
    }
    int loser = x + y - winner;
    if (lostAt[loser] == UNBEATEN) lostAt[loser] = asked;
    if (firstBy[loser] == 0) firstBy[loser] = winner;
    else if (firstBy[loser] != winner) manyBy[loser] = 1;
    return winner;
}

pair<int, int> topTwo(int n, const vector<int>& c) {
    vector<vector<int>> victims(n + 1);
    int at = n + 1;
    for (int i = 1; i <= n; i++)
        for (int k = 0; k < c[i]; k++) victims[i].push_back(at++);
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    for (int i = 1; i <= n; i++) heap.push({c[i], i});
    while (heap.size() > 1) {
        auto [low, x] = heap.top();
        heap.pop();
        auto [high, y] = heap.top();
        heap.pop();
        int winner = ask(x, y);
        victims[winner].push_back(x + y - winner);
        heap.push({max(low, high) + 1, winner});  // viz: merge
    }
    int champion = heap.top().second;
    int second = victims[champion][0];
    for (size_t k = 1; k < victims[champion].size(); k++) {
        second = ask(second, victims[champion][k]);  // viz: playoff
    }
    return {champion, second};
}

bool proved(int a, int b) {
    int total = (int)lostAt.size() - 1;
    if (a < 1 || a > total || b < 1 || b > total || a == b) return false;
    int unbeaten = 0, openOnes = 0;
    for (int x = 1; x <= total; x++) {
        if (lostAt[x] == UNBEATEN) unbeaten++;
        if (firstBy[x] == a && !manyBy[x]) openOnes++;
    }
    return unbeaten == 1 && lostAt[a] == UNBEATEN && firstBy[b] == a && !manyBy[b] && openOnes == 1;
}

int main() {
    int n;
    if (scanf("%d %d", &n, &mood) != 2) return 0;
    vector<int> c(n + 1, 0);
    int total = n;
    long long sum = 0;
    for (int i = 1; i <= n; i++) {
        if (scanf("%d", &c[i]) != 1) return 0;
        total += c[i];
        sum += 1LL << c[i];
    }
    lostAt.assign(total + 1, UNBEATEN);
    weight.assign(total + 1, 1);
    firstBy.assign(total + 1, 0);
    manyBy.assign(total + 1, 0);
    int at = n + 1;
    for (int i = 1; i <= n; i++) {
        weight[i] = 1LL << c[i];
        for (int k = 0; k < c[i]; k++, at++) {
            firstBy[at] = i;
            lostAt[at] = mood ? -at : at - total - 1;
        }
    }
    int height = 0;
    while ((1LL << height) < sum) height++;
    limitQ = n - 1 + height - 1;
    auto [best, second] = topTwo(n, c);
    puts(proved(best, second) ? "proved" : "not proved");
    return 0;
}
