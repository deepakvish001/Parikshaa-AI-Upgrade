#include <bits/stdc++.h>
using namespace std;

// A tea stall writes down the cups it sold each day. For each new day, the span is
// the number of days in a row, ending today, with sales at most today's.
// The days come one at a time, so we keep a stack of (cups, span) pairs.
struct SpanCounter {
    vector<pair<int, int>> st;  // cups of a day, and that day's span
    int next(int cups) {
        int span = 1;  // today itself
        while (!st.empty() && st.back().first <= cups) {
            span += st.back().second;  // that day already covers its own run
            st.pop_back();
        }
        st.push_back({cups, span});
        return span;
    }
};

int main() {
    vector<int> cups = {30, 25, 28, 28, 40, 22, 35, 50};
    SpanCounter sc;
    for (int d = 0; d < (int)cups.size(); d++) {
        int span = sc.next(cups[d]);
        cout << "day " << d << ": " << cups[d] << " cups, span " << span
             << ", stack size " << sc.st.size() << "\n";
    }

    // 1000000 days of rising sales: every day pops the day before it.
    SpanCounter up;
    int last = 0;
    for (int d = 1; d <= 1000000; d++) last = up.next(d);
    cout << "1000000 rising days: last span = " << last << ", stack size = " << up.st.size() << "\n";

    // 1000000 days of falling sales: nothing is ever popped.
    SpanCounter down;
    long long total = 0;
    for (int d = 1000000; d >= 1; d--) total += down.next(d);
    cout << "1000000 falling days: sum of spans = " << total << ", stack size = " << down.st.size() << "\n";
}
