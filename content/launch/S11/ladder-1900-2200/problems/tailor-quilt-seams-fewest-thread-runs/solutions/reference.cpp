#include <bits/stdc++.h>
using namespace std;

static int pairs_without(const vector<long long>& items, long long S, int skip) {
    int low = 0, high = (int)items.size() - 1, made = 0;
    while (true) {
        if (low == skip) low++;
        if (high == skip) high--;
        if (low >= high) return made;
        if (items[low] + items[high] <= S) {
            made++;
            low++;
        }
        high--;
    }
}
int minThreads(int n, int S, const vector<int>& p, const vector<int>& w) {
    vector<vector<long long>> pieces(n + 1);
    int threads = 0;
    for (int v = n; v >= 1; v--) {
        vector<long long>& items = pieces[v];
        sort(items.begin(), items.end());
        int size = items.size();
        int most = pairs_without(items, S, -1);
        long long up = 0;
        if (v > 1 && size && pairs_without(items, S, size - 1) == most) {
            int low = 0, high = size - 1;
            while (low < high) {
                int mid = (low + high) / 2;
                if (pairs_without(items, S, mid) == most) high = mid;
                else low = mid + 1;
            }
            up = items[low];
            threads += size - 1 - most;
        } else {
            threads += size - most;
        }
        if (v > 1) {
            long long length = up + w[v];
            if (length > S) {
                threads++;
                length = w[v];
            }
            pieces[p[v]].push_back(length);  // viz: point
        }
    }
    return threads;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, S;
    cin >> n >> S;
    vector<int> p(n + 1, 0), w(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> p[i] >> w[i];
    cout << minThreads(n, S, p, w) << '\n';
    return 0;
}
