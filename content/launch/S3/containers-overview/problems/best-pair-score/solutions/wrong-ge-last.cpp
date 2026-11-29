#include <bits/stdc++.h>
using namespace std;

// Bug: takes a new entry when score >= best score. On a tie the entry read LAST wins,
// whatever its name, instead of the smallest name.
int main() {
    int n;
    cin >> n;
    string best_name, name;
    int best_score, score;
    cin >> best_name >> best_score;
    for (int i = 1; i < n; i++) {
        cin >> name >> score;
        if (score >= best_score) {
            best_name = name;
            best_score = score;
        }
    }
    cout << best_name << ' ' << best_score << '\n';
    return 0;
}
