#include <bits/stdc++.h>
using namespace std;

// kind[i] is '+', '-' or '?' and num[i] is its number. Return the answers to the '?' lines in order.
vector<int> runRegister(int q, const vector<char>& kind, const vector<int>& num) {
    const int top = 100000;
    vector<int> size(top + 1, 0), have(top + 1, 0), found;
    for (int i = 0; i < q; i++) {
        int x = num[i];
        if (kind[i] != '?') {
            int want = kind[i] == '+' ? 1 : 0;
            if (want == 1 && have[x] == 1) continue;
            int step = want ? 1 : -1;
            int lo = 1, hi = top;
            while (true) {
                int mid = (lo + hi) / 2;
                size[mid] += step;
                if (x == mid) break;
                if (x < mid) hi = mid - 1;
                else lo = mid + 1;
            }
            have[x] = want;  // viz: put
        } else {
            int k = x, answer = -1, lo = 1, hi = top;
            if (k <= size[(1 + top) / 2]) {
                while (answer == -1) {
                    int mid = (lo + hi) / 2;
                    int left = lo < mid ? size[(lo + mid - 1) / 2] : 0;
                    if (k <= left) {
                        hi = mid - 1;
                    } else if (have[mid] && k == left + 1) {
                        answer = mid;
                    } else {
                        k -= left + have[mid];
                        lo = mid + 1;
                    }
                }
            }
            found.push_back(answer);  // viz: ask
        }
    }
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<char> kind(q);
    vector<int> num(q);
    for (int i = 0; i < q; i++) cin >> kind[i] >> num[i];
    for (int answer : runRegister(q, kind, num)) cout << answer << '\n';
    return 0;
}
