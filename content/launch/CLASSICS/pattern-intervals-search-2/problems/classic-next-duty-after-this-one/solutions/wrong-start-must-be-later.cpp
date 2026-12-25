#include <bits/stdc++.h>
using namespace std;

vector<int> nextDuty(const vector<int>& starts, const vector<int>& ends) {
    int n = starts.size();
    vector<pair<int, int>> order;
    for (int i = 0; i < n; i++) order.push_back({starts[i], i + 1});
    sort(order.begin(), order.end());
    vector<int> answer;
    for (int end : ends) {
        int low = 0, high = n;
        while (low < high) {
            int mid = (low + high) / 2;
            if (order[mid].first <= end) low = mid + 1;
            else high = mid;
        }
        answer.push_back(low < n ? order[low].second : -1);  // viz: found
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> starts(n), ends(n);
    for (int i = 0; i < n; i++) cin >> starts[i] >> ends[i];
    vector<int> answer = nextDuty(starts, ends);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
