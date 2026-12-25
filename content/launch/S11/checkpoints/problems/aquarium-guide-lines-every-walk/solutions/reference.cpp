#include <bits/stdc++.h>
using namespace std;

long long guideLines(const string& tanks) {
    long long n = tanks.size();
    long long total = 0;
    long long lastPos = 0;
    char lastKind = 0;
    for (long long i = 1; i <= n; i++) {
        char kind = tanks[i - 1];
        if (kind == '.') continue;
        long long starts = kind == lastKind ? i - lastPos : i;
        total += starts * (n - i + 1);  // viz: add
        lastPos = i;
        lastKind = kind;
    }
    return total;
}

int main() {
    int n;
    string tanks;
    cin >> n >> tanks;
    cout << guideLines(tanks) << '\n';
    return 0;
}
