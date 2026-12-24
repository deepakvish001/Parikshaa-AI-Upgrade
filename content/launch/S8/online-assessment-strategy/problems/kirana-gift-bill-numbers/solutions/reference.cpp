#include <bits/stdc++.h>
using namespace std;

// Return the bill number for each mark, or -1.
vector<int> giftBills(const vector<long long>& bill, const vector<long long>& mark) {
    vector<long long> total(1, 0);
    for (long long amount : bill) total.push_back(total.back() + amount);
    vector<int> answer;
    for (long long t : mark) {
        int low = 1, high = total.size();
        while (low < high) {
            int mid = (low + high) / 2;
            if (total[mid] >= t) high = mid;  // viz: look
            else low = mid + 1;
        }
        answer.push_back(low < (int)total.size() ? low : -1);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> bill(n), mark(q);
    for (auto& v : bill) cin >> v;
    for (auto& v : mark) cin >> v;
    for (int v : giftBills(bill, mark)) cout << v << ' ';
    cout << '\n';
    return 0;
}
