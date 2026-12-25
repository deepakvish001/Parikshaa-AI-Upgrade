#include <bits/stdc++.h>
using namespace std;

// type[i] is 1 (add) or 2 (take out), hour[i] is the ready hour. Return the q answers.
vector<int> finishHours(int k, const vector<int>& type, const vector<int>& hour) {
    int top = *max_element(hour.begin(), hour.end()) + 40;
    vector<int> digit(top, 0);
    vector<char> listed(top, 0);
    priority_queue<int> heap;
    vector<int> answers;
    for (size_t i = 0; i < type.size(); i++) {
        int place = hour[i], step = type[i] == 1 ? 1 : -1;
        digit[place] += step;
        while (abs(digit[place]) == k) {
            digit[place] = 0;
            place++;
            digit[place] += step;
        }
        if (digit[place] != 0 && !listed[place]) {
            listed[place] = 1;
            heap.push(place);
        }
        int answer;
        while (true) {
            while (digit[heap.top()] == 0) {
                listed[heap.top()] = 0;
                heap.pop();
            }
            int high = heap.top();
            if (digit[high] > 1) {
                answer = high + 1;
                break;
            }
            heap.pop();
            while (!heap.empty() && digit[heap.top()] == 0) {
                listed[heap.top()] = 0;
                heap.pop();
            }
            int low = heap.empty() ? -1 : heap.top();
            if (low >= 0 && low == high - 1 && digit[low] < 0) {
                // 1 at place high is k at place low: the top digit goes away
                digit[high] = 0;
                listed[high] = 0;
                digit[low] += k;
                continue;
            }
            heap.push(high);
            answer = low < 0 || digit[low] < 0 ? high : high + 1;
            break;
        }
        answers.push_back(answer);  // viz: change
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    vector<int> type(q), hour(q);
    for (int i = 0; i < q; i++) cin >> type[i] >> hour[i];
    for (int x : finishHours(k, type, hour)) cout << x << '\n';
    return 0;
}
