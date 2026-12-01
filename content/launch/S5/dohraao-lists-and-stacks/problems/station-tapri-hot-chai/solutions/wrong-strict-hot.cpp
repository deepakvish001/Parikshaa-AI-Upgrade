#include <bits/stdc++.h>
using namespace std;

// Treats a glass as hot only when t - g < h, so a glass exactly h minutes old is thrown away
// although the statement says it is still hot.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long h;
    cin >> n >> h;
    vector<long long> glasses;
    size_t head = 0;
    string out;
    for (int i = 0; i < n; i++) {
        char kind;
        long long t;
        cin >> kind >> t;
        if (kind == 'G') {
            glasses.push_back(t);
        } else {
            while (head < glasses.size() && t - glasses[head] >= h) head++;
            if (head == glasses.size()) out += "-1\n";
            else out += to_string(glasses[head++]) + "\n";
        }
    }
    cout << out;
    return 0;
}
