#include <bits/stdc++.h>
using namespace std;

struct NewsBundles {
    vector<long long> left;
    vector<int> editions;
    size_t front = 0;
    NewsBundles(const vector<long long>& c, const vector<int>& e) : left(c), editions(e) {}
    int hand(long long x) {
        while (front < left.size() && left[front] <= x) {
            x -= left[front];
            front++;  // viz: skip
        }
        if (front == left.size()) return -1;
        left[front] -= x;
        return editions[front];  // viz: cut
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> counts(n);
    vector<int> editions(n);
    for (int i = 0; i < n; i++) cin >> counts[i] >> editions[i];
    NewsBundles agent(counts, editions);
    while (q--) {
        long long x;
        cin >> x;
        cout << agent.hand(x) << '\n';
    }
    return 0;
}
