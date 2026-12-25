#include <bits/stdc++.h>
using namespace std;

class Desk {
    vector<pair<int, int>> days;  // {books, run}
public:
    // Return the run of the day that has just arrived.
    int addDay(int books) {
        int run = 1;
        while (!days.empty() && days.back().first <= books) {
            run += days.back().second;
            days.pop_back();  // viz: pop
        }
        days.push_back({books, run});  // viz: push
        return run;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    Desk desk;
    for (int i = 0; i < n; i++) {
        int books;
        cin >> books;
        if (i > 0) cout << ' ';
        cout << desk.addDay(books);
    }
    cout << '\n';
    return 0;
}
