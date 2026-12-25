#include <bits/stdc++.h>
using namespace std;

// Return the sum of the x smallest delays of every stretch of m trains.
vector<long long> smallestSums(const vector<int>& delays, int m, int x) {
    typedef pair<int, int> Train;  // delay, place
    priority_queue<Train> low;
    priority_queue<Train, vector<Train>, greater<Train>> high;
    int n = delays.size(), count_ = 0;
    vector<char> chosen(n, 0);
    long long total = 0;
    vector<long long> answer;
    for (int i = 0; i < n; i++) {
        int left = i - m;  // viz: arrive
        if (left >= 0 && !low.empty() && delays[left] <= low.top().first) {
            count_--;
            total -= delays[left];
        }
        while (!low.empty() && low.top().second <= left) low.pop();
        Train now(delays[i], i);
        if (!low.empty() && now < low.top()) {
            low.push(now);
            chosen[i] = 1;
            count_++;
            total += delays[i];
        } else {
            high.push(now);
        }
        while (count_ > x) {
            while (low.top().second <= left) low.pop();
            Train t = low.top();
            low.pop();
            chosen[t.second] = 0;
            count_--;
            total -= t.first;
            high.push(t);
        }
        while (count_ < x && !high.empty()) {
            Train t = high.top();
            high.pop();
            if (t.second <= left) continue;
            low.push(t);
            chosen[t.second] = 1;
            count_++;
            total += t.first;
        }
        if (i >= m - 1) answer.push_back(total);  // viz: score
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, x;
    cin >> n >> m >> x;
    vector<int> delays(n);
    for (int& v : delays) cin >> v;
    vector<long long> answer = smallestSums(delays, m, x);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
