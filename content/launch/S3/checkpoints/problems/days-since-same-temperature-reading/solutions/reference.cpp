#include <bits/stdc++.h>
using namespace std;

vector<int> daysSince(int n, const vector<int>& temp) {
    map<int, int> last;
    vector<int> answer(n);
    for (int i = 0; i < n; i++) {
        answer[i] = last.count(temp[i]) ? i - last[temp[i]] : -1;  // viz: look
        last[temp[i]] = i;
    }
    return answer;
}

int main() {
    int n;
    cin >> n;
    vector<int> temp(n);
    for (int& v : temp) cin >> v;
    vector<int> answer = daysSince(n, temp);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
