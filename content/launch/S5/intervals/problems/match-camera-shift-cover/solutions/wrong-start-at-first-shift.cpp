#include <bits/stdc++.h>
using namespace std;

// Wrong: starts the covered stretch at the earliest shift's start instead of at minute 0.
// If no shift starts at minute 0, the first minutes of the match have no camera, but this
// code never notices and prints a count instead of -1.
int fewestCameras(vector<pair<int, int>>& shifts, int T) {
    sort(shifts.begin(), shifts.end());
    int n = shifts.size();
    int cur = shifts[0].first, count = 0, i = 0;
    while (cur < T) {
        int reach = cur;
        while (i < n && shifts[i].first <= cur) {
            reach = max(reach, shifts[i].second);
            i++;
        }
        if (reach == cur) return -1;
        cur = reach;
        count++;
    }
    return count;
}

int main() {
    int t;
    scanf("%d", &t);
    while (t--) {
        int n, T;
        scanf("%d %d", &n, &T);
        vector<pair<int, int>> shifts(n);
        for (auto& s : shifts) scanf("%d %d", &s.first, &s.second);
        printf("%d\n", fewestCameras(shifts, T));
    }
    return 0;
}
