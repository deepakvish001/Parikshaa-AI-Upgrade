#include <bits/stdc++.h>
using namespace std;

vector<pair<int, int>> smallestRotation(vector<pair<int, int>> ring) {
    int n = ring.size(), i = 0, j = 1, same = 0;
    while (i < n && j < n && same < n) {
        const auto& a = ring[(i + same) % n];
        const auto& b = ring[(j + same) % n];
        if (a == b) {
            same++;
            continue;
        }
        if (a > b) i += same + 1;
        else j += same + 1;
        if (i == j) j++;
        same = 0;
    }
    if (n > 0) rotate(ring.begin(), ring.begin() + min(i, j), ring.end());
    return ring;
}

// k[i] is the bunch size of colour i (from 1); a bangle is a list of {colour, count}. Return the answers.
vector<int> sameBangle(const vector<int>& k, const vector<vector<pair<int, int>>>& bangles) {
    map<vector<pair<int, int>>, int> first;
    vector<int> answer;
    for (const auto& runs : bangles) {
        vector<pair<int, int>> stack;
        for (auto [colour, beads] : runs) {
            if (!stack.empty() && stack.back().first == colour) {
                beads += stack.back().second;
                stack.pop_back();
            }
            beads %= k[colour];
            if (beads) stack.push_back({colour, beads});  // viz: push
        }
        int lo = 0, hi = (int)stack.size() - 1;
        for (int once = 0; once < 1 && lo < hi && stack[lo].first == stack[hi].first; once++) {
            int beads = (stack[lo].second + stack[hi].second) % k[stack[lo].first];
            hi--;
            if (beads) {
                stack[lo].second = beads;
                break;
            }
            lo++;
        }
        vector<pair<int, int>> ring(stack.begin() + lo, stack.begin() + hi + 1);
        vector<pair<int, int>> back(ring.rbegin(), ring.rend());
        auto name = min(smallestRotation(ring), smallestRotation(back));
        int number = (int)answer.size() + 1;
        answer.push_back(first.emplace(name, number).first->second);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, c;
    cin >> m >> c;
    vector<int> k(c + 1);
    for (int i = 1; i <= c; i++) cin >> k[i];
    vector<vector<pair<int, int>>> bangles(m);
    for (auto& runs : bangles) {
        int r;
        cin >> r;
        runs.resize(r);
        for (auto& [colour, beads] : runs) cin >> colour >> beads;
    }
    for (int x : sameBangle(k, bangles)) cout << x << ' ';
    cout << '\n';
    return 0;
}
