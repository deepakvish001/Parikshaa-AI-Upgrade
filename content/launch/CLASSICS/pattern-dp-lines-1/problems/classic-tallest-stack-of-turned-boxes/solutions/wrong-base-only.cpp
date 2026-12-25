#include <bits/stdc++.h>
using namespace std;

// boxes[i] holds the three sides of carton i. Return the greatest height.
long long tallestStack(vector<array<int, 3>> boxes) {
    for (auto& box : boxes) sort(box.begin(), box.end());
    sort(boxes.rbegin(), boxes.rend());
    vector<long long> best(boxes.size(), 0);
    long long answer = 0;
    for (size_t i = 0; i < boxes.size(); i++) {
        long long top = 0;
        for (size_t j = 0; j < i; j++)
            if (boxes[j][0] >= boxes[i][0] && boxes[j][1] >= boxes[i][1] && best[j] > top) top = best[j];
        best[i] = top + boxes[i][2];  // viz: place
        answer = std::max(answer, best[i]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> boxes(n);
    for (auto& box : boxes) cin >> box[0] >> box[1] >> box[2];
    cout << tallestStack(boxes) << '\n';
    return 0;
}
