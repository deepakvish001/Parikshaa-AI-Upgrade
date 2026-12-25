#include <bits/stdc++.h>
using namespace std;

class TurfDiary {
    int gap;
    map<int, int> saved;

public:
    TurfDiary(int gap) : gap(gap) {}
    int book(int start, int end) {
        auto next_one = saved.lower_bound(start);
        int ok = 1;
        if (next_one != saved.end() && end + gap > next_one->first) ok = 0;
        if (next_one != saved.begin() && prev(next_one)->second + gap > start) ok = 0;
        if (ok) saved[start] = end;
        return ok;  // viz: book
    }
    int cancel(int start) {
        int had = (int)saved.erase(start);
        return had;  // viz: cancel
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, gap;
    cin >> q >> gap;
    TurfDiary diary(gap);
    while (q--) {
        char op;
        int start, end;
        cin >> op >> start;
        if (op == 'B') {
            cin >> end;
            cout << diary.book(start, end) << '\n';
        } else {
            cout << diary.cancel(start) << '\n';
        }
    }
    return 0;
}
