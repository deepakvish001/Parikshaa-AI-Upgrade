#include <bits/stdc++.h>
using namespace std;

pair<int, int> seatGuests(int A, int B, const vector<int>& s) {
    const int FAR = 1000000;
    vector<vector<int>> fam(A + 1, vector<int>(B + 1, FAR));
    fam[0][0] = 0;
    int people = 0, count = 0;
    for (int x : s) {
        for (int a = A; a >= 0; a--)
            for (int b = B; b >= 0; b--) {
                if (a >= x) fam[a][b] = min(fam[a][b], fam[a - x][b] + 1);
                if (b >= x) fam[a][b] = min(fam[a][b], fam[a][b - x] + 1);
            }
        for (int a = 0; a <= A; a++)
            for (int b = 0; b <= B; b++)
                if (fam[a][b] < FAR && (a + b > people || (a + b == people && fam[a][b] < count)))
                    people = a + b, count = fam[a][b];  // viz: family
    }
    return {people, count};
}

int main() {
    int n, A, B;
    cin >> n >> A >> B;
    vector<int> s(n);
    for (int& x : s) cin >> x;
    auto [people, count] = seatGuests(A, B, s);
    cout << people << ' ' << count << '\n';
    return 0;
}
