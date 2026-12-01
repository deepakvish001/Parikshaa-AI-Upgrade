#include <bits/stdc++.h>
using namespace std;

// Bug: copies the "at most" template and adds right - left + 1 after shrinking. But after the
// shrink the window s[left..right] is missing a colour, so this counts the pieces WITHOUT all 3
// colours, the opposite of what is asked.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int cnt[128] = {0};
    int left = 0;
    long long ans = 0;
    for (int right = 0; right < n; right++) {
        cnt[(int)s[right]]++;
        while (cnt['R'] > 0 && cnt['G'] > 0 && cnt['B'] > 0) {
            cnt[(int)s[left]]--;
            left++;
        }
        ans += right - left + 1;
    }
    cout << ans << '\n';
    return 0;
}
