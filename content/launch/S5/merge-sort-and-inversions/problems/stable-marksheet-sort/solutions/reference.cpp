#include <bits/stdc++.h>
using namespace std;

vector<int> tmp;  // one shared buffer for every merge

// Sort order[lo..hi] (roll positions) by marks, highest first. Equal marks keep their input order.
void mergeSortByMarks(vector<int>& order, const vector<int>& marks, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    mergeSortByMarks(order, marks, lo, mid);
    mergeSortByMarks(order, marks, mid + 1, hi);
    int i = lo, j = mid + 1, w = lo;
    while (i <= mid && j <= hi) {
        // >= : on equal marks the LEFT student goes first. The left run came earlier in the input,
        // so equal students never swap. This one character makes the sort stable.
        if (marks[order[i]] >= marks[order[j]]) tmp[w++] = order[i++];
        else tmp[w++] = order[j++];
    }
    while (i <= mid) tmp[w++] = order[i++];
    while (j <= hi) tmp[w++] = order[j++];
    for (w = lo; w <= hi; w++) order[w] = tmp[w];  // viz: merged
}

// order[p] is the input position of the student who is now at position p.
int countMoved(const vector<int>& order) {
    int moved = 0;
    for (int p = 0; p < (int)order.size(); p++)
        if (order[p] != p) moved++;  // viz: moved
    return moved;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> names(n);
    vector<int> marks(n);
    for (int q = 0; q < n; q++) cin >> names[q] >> marks[q];
    vector<int> order(n);
    for (int q = 0; q < n; q++) order[q] = q;
    tmp.assign(n, 0);
    mergeSortByMarks(order, marks, 0, n - 1);
    string out;
    for (int s : order) {
        out += names[s];
        out += '\n';
    }
    out += to_string(countMoved(order));
    out += '\n';
    cout << out;
    return 0;
}
