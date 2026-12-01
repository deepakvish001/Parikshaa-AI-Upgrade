#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int cnt[128] = {0};   // colours in the window s[left..right]
    int left = 0;
    long long ans = 0;
    for (int right = 0; right < n; right++) {
        cnt[(int)s[right]]++;
        // shrink while the window still holds all 3 colours
        while (cnt['R'] > 0 && cnt['G'] > 0 && cnt['B'] > 0) {
            cnt[(int)s[left]]--;
            left++;
        }
        // pieces s[i..right] with i < left hold all 3 colours: there are left of them
        ans += left;   // viz: add
    }
    cout << ans << '\n';
    return 0;
}
