#include <bits/stdc++.h>
using namespace std;

// roster has letters B, P, S, F. Return the length of the shortest block.
int shortestRewrite(const string& roster) {
    int n = roster.size(), limit = n / 4;
    int out[128] = {0};
    for (char c : roster) out[(int)c]++;
    auto fits = [&]() {
        return out['B'] <= limit && out['P'] <= limit && out['S'] <= limit && out['F'] <= limit;
    };
    if (fits()) return 0;
    int best = n, left = 0;
    for (int right = 0; right < n; right++) {
        out[(int)roster[right]]--;  // viz: take
        while (fits()) {
            best = std::min(best, right - left + 1);
            out[(int)roster[left]]++;  // viz: give
            left++;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string roster;
    cin >> roster;
    cout << shortestRewrite(roster) << '\n';
    return 0;
}
