#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    int n = a.size(), m = b.size();
    vector<int> cost(m + 1);
    vector<unsigned long long> ways(m + 1, 1);
    for (int j = 0; j <= m; j++) cost[j] = j;
    for (int i = 1; i <= n; i++) {
        int dc = cost[0];
        unsigned long long dw = ways[0];
        cost[0] = i;
        for (int j = 1; j <= m; j++) {
            int uc = cost[j];
            unsigned long long uw = ways[j];
            int best = dc + (a[i - 1] != b[j - 1]);
            unsigned long long count = dw;
            if (uc + 1 < best) best = uc + 1, count = uw;
            else if (uc + 1 == best) count += uw;
            if (cost[j - 1] + 1 < best) best = cost[j - 1] + 1, count = ways[j - 1];
            else if (cost[j - 1] + 1 == best) count += ways[j - 1];
            cost[j] = best;
            ways[j] = count;
            dc = uc;
            dw = uw;
        }
    }
    cout << cost[m] << ' ' << ways[m] % 1000000007ULL << endl;
}
