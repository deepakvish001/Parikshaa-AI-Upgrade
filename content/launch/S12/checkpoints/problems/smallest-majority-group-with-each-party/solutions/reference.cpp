#include <bits/stdc++.h>
using namespace std;

// Return, for each party, the size of the smallest ruling group that has it.
vector<int> smallestGroups(const vector<int>& seats) {
    vector<int> order = seats;
    sort(order.rbegin(), order.rend());
    long long total = 0;
    for (int s : order) total += s;
    long long taken = 0;
    int k = 0;
    while (2 * taken <= total) {
        taken += order[k];  // viz: take
        k++;
    }
    int kth = order[k - 1];
    long long rest = taken - kth;
    vector<int> answer;
    for (int s : seats) {
        int size = (s >= kth || 2 * (rest + s) > total) ? k : k + 1;  // viz: party
        answer.push_back(size);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> seats(n);
    for (int& s : seats) cin >> s;
    vector<int> answer = smallestGroups(seats);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
