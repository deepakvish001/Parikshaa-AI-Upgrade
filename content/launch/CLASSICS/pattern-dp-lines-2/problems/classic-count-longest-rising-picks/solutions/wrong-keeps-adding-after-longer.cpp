#include <bits/stdc++.h>
using namespace std;

int countCharts(int n, const vector<int>& marks) {
    const int mod = 1000000007;
    vector<int> length(n, 1), ways(n, 1);
    int longest = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (marks[j] >= marks[i]) continue;
            int reach = length[j] + 1;
            if (reach > length[i]) {
                length[i] = reach;
                ways[i] = (ways[i] + ways[j]) % mod;
            } else if (reach == length[i]) {
                ways[i] = (ways[i] + ways[j]) % mod;
            }
        }
        longest = longest > length[i] ? longest : length[i];  // viz: end
    }
    int answer = 0;
    for (int i = 0; i < n; i++)
        if (length[i] == longest) answer = (answer + ways[i]) % mod;
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> marks(n);
    for (int& mark : marks) cin >> mark;
    cout << countCharts(n, marks) << '\n';
    return 0;
}
