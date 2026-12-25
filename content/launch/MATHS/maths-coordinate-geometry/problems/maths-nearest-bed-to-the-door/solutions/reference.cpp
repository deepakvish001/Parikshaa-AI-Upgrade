#include <bits/stdc++.h>
using namespace std;

// beds holds {x, y}. Return {bed number, count}.
pair<int, int> nearestBed(long long px, long long py, const vector<pair<long long, long long>>& beds) {
    long long best = -1;
    int first = 0, total = 0;
    for (int i = 0; i < (int)beds.size(); i++) {
        long long dx = beds[i].first - px, dy = beds[i].second - py;
        long long square = dx * dx + dy * dy;  // viz: bed
        if (best < 0 || square < best) {
            best = square;
            first = i + 1;
            total = 1;
        } else if (square == best) {
            total++;
        }
    }
    return {first, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long px, py;
    cin >> n >> px >> py;
    vector<pair<long long, long long>> beds(n);
    for (auto& bed : beds) cin >> bed.first >> bed.second;
    auto answer = nearestBed(px, py, beds);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
