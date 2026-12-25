#include <bits/stdc++.h>
using namespace std;

// Booking i pairs assistant a[i] with customer c[i]. Return a slot (1..d) for each booking.
vector<int> slotOf, usedEdge, ptrAt, headAt, nextItem, itemEdge;

void splitSlots(int n, const vector<int>& a, const vector<int>& c, const vector<int>& edges, int degree, int low) {
    if (degree == 1) {
        for (int e : edges) slotOf[e] = low;
        return;
    }
    std::fill(headAt.begin(), headAt.end(), -1);
    int items = 0;
    for (int e : edges) {
        usedEdge[e] = 0;
        for (int v : {a[e] - 1, n + c[e] - 1}) {
            itemEdge[items] = e;
            nextItem[items] = headAt[v];
            headAt[v] = items++;
        }
    }
    vector<int> halves[2];
    for (int start = 0; start < 2 * n; start++) {
        int at = start, side = 0;
        while (true) {
            while (headAt[at] >= 0 && usedEdge[itemEdge[headAt[at]]]) headAt[at] = nextItem[headAt[at]];
            if (headAt[at] < 0) break;
            int e = itemEdge[headAt[at]];
            usedEdge[e] = 1;
            halves[halves[0].size() + halves[1].size() < edges.size() / 2 ? 0 : 1].push_back(e);
            side ^= 1;
            at ^= (a[e] - 1) ^ (n + c[e] - 1);
        }
    }
    splitSlots(n, a, c, halves[0], degree / 2, low);
    splitSlots(n, a, c, halves[1], degree / 2, low + degree / 2);
}

vector<int> assignSlots(int n, int d, const vector<int>& a, const vector<int>& c) {
    int m = n * d;
    slotOf.assign(m, 0);
    usedEdge.assign(m, 0);
    headAt.assign(2 * n, -1);
    nextItem.assign(2 * m, 0);
    itemEdge.assign(2 * m, 0);
    vector<int> all(m);
    for (int i = 0; i < m; i++) all[i] = i;
    splitSlots(n, a, c, all, d, 1);
    return slotOf;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> a(n * d), c(n * d);
    for (int i = 0; i < n * d; i++) cin >> a[i] >> c[i];
    for (int s : assignSlots(n, d, a, c)) cout << s << ' ';
    cout << '\n';
    return 0;
}
