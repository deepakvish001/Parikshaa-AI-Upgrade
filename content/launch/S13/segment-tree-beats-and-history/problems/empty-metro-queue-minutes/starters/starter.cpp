#include <bits/stdc++.h>
using namespace std;

// minutes: {l, r, v}. questions: {p, s, e}. Return the answers in the order of the questions.
vector<int> emptyMinutes(const vector<int>& people, const vector<array<int, 3>>& minutes, const vector<array<int, 3>>& questions) {
    // TODO: your code here
    return vector<int>(questions.size(), 0);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w, d, c, h;
    cin >> n >> w >> d >> c >> h;
    vector<int> people(n);
    for (int& a : people) cin >> a;
    vector<array<int, 3>> minutes(w * d), questions(c * h);
    for (int j = 0; j < w * d; j++) {
        if (j < w) cin >> minutes[j][0] >> minutes[j][1] >> minutes[j][2];
        else minutes[j] = minutes[j - w];
    }
    for (int i = 0; i < c * h; i++) {
        if (i % h == 0) cin >> questions[i][0] >> questions[i][1] >> questions[i][2];
        else questions[i] = {questions[i - 1][0] + 1, questions[i - 1][1], questions[i - 1][2]};
    }
    for (int a : emptyMinutes(people, minutes, questions)) cout << a << '\n';
    return 0;
}
