#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> crystal(n + 1), sale(n + 1);
    for (int i = 1; i <= n; i++) cin >> crystal[i];
    for (int i = 1; i <= n; i++) cin >> sale[i];
    vector<vector<pair<int, long long>>> plans(n + 1);
    plans[0] = {{0, 0}};
    for (int end = 1; end <= n; end++) {
        int number = 0;
        long long most = -1;
        vector<pair<int, long long>>& here = plans[end];
        for (int cut = end - 1; cut >= 0; cut--) {
            int wider = number | crystal[cut + 1];
            if (wider != number && most >= 0) here.push_back({number, most + sale[end]});
            number = wider;
            for (const auto& [before, money] : plans[cut])
                if (before <= number && money > most) most = money;
        }
        if (most >= 0) here.push_back({number, most + sale[end]});
    }
    long long answer = 0;
    for (const auto& [number, money] : plans[n]) answer = max(answer, money);
    cout << answer << '\n';
}
