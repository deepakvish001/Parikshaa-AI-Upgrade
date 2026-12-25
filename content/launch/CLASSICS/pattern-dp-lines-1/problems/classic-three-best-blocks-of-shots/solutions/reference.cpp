#include <bits/stdc++.h>
using namespace std;

// Return the three first shots, numbered from 1.
vector<int> bestThreeBlocks(const vector<int>& scores, int k) {
    int n = scores.size();
    int blocks = n - k + 1;
    vector<long long> window(blocks, 0);
    long long running = 0;
    for (int i = 0; i < k; i++) running += scores[i];
    window[0] = running;
    for (int i = 1; i < blocks; i++) {
        running += scores[i + k - 1] - scores[i - 1];
        window[i] = running;
    }
    vector<int> left(blocks, 0), right(blocks, blocks - 1);
    for (int i = 1; i < blocks; i++) left[i] = window[i] > window[left[i - 1]] ? i : left[i - 1];
    for (int i = blocks - 2; i >= 0; i--) right[i] = window[i] >= window[right[i + 1]] ? i : right[i + 1];
    long long best = 0;
    vector<int> answer = {1, 1, 1};
    for (int mid = k; mid < blocks - k; mid++) {
        int first = left[mid - k];
        int last = right[mid + k];
        long long total = window[first] + window[mid] + window[last];  // viz: middle
        if (total > best) {
            best = total;
            answer = {first + 1, mid + 1, last + 1};
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> scores(n);
    for (int& x : scores) cin >> x;
    vector<int> answer = bestThreeBlocks(scores, k);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << '\n';
    return 0;
}
