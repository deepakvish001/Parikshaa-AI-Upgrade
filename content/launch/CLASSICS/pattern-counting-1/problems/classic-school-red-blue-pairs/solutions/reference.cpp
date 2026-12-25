#include <bits/stdc++.h>
using namespace std;

struct Call {
    int kind;
    int i;
    long long value;  // v for kind 1, t for kind 2
};

// i starts from 1. Return the answers of the calls of kind 2.
vector<int> pairCounts(const vector<int>& red, const vector<int>& blue, const vector<Call>& calls) {
    vector<long long> score(blue.begin(), blue.end());
    unordered_map<long long, int> have;
    for (long long s : score) have[s]++;
    vector<int> answers;
    for (const Call& call : calls) {
        if (call.kind == 1) {
            int i = call.i - 1;
            have[score[i]]--;
            score[i] += call.value;
            have[score[i]]++;  // viz: add
        } else {
            int total = 0;
            for (int r : red) {
                auto it = have.find(call.value - r);
                if (it != have.end()) total += it->second;
            }
            answers.push_back(total);  // viz: ask
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> red(n), blue(m);
    for (int& x : red) cin >> x;
    for (int& x : blue) cin >> x;
    vector<Call> calls(q);
    for (Call& call : calls) {
        cin >> call.kind;
        call.i = 0;
        if (call.kind == 1) cin >> call.i;
        cin >> call.value;
    }
    for (int answer : pairCounts(red, blue, calls)) cout << answer << '\n';
    return 0;
}
