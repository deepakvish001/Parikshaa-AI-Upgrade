#include <bits/stdc++.h>
using namespace std;

long long wetStretches(const string& diary) {
    int n = diary.size();
    vector<int> seen(2 * n + 1, 0);
    int total = n;
    seen[total] = 1;
    long long below = 0, answer = 0;
    for (char day : diary) {
        if (day == 'R') {
            below += seen[total];
            total++;
        } else {
            total--;
            below -= seen[total];
        }
        answer += below;  // viz: day
        seen[total]++;
    }
    return answer;
}

int main() {
    int n;
    string diary;
    cin >> n >> diary;
    cout << wetStretches(diary) << '\n';
    return 0;
}
