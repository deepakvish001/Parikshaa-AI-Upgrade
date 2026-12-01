#include <bits/stdc++.h>
using namespace std;

// The road list stays sorted and has no overlaps. Each change is one pass: O(n).
using List = vector<pair<int, int>>;

// Insert [a, b]: copy the stretches that end before a, swallow the ones that touch or overlap, copy the rest.
List insertOne(const List& v, int a, int b) {
    List res;
    size_t i = 0;
    while (i < v.size() && v[i].second < a) res.push_back(v[i++]);  // ends before the new one
    while (i < v.size() && v[i].first <= b) {                       // touches or overlaps it
        a = min(a, v[i].first);
        b = max(b, v[i].second);
        i++;
    }
    res.push_back({a, b});
    while (i < v.size()) res.push_back(v[i++]);                     // starts after it
    return res;
}

// Remove [a, b] (that part of the road opens again): keep only the pieces outside it.
List removeOne(const List& v, int a, int b) {
    List res;
    for (auto [l, r] : v) {
        if (r <= a || l >= b) {  // no shared length: keep it whole
            res.push_back({l, r});
            continue;
        }
        if (l < a) res.push_back({l, a});  // the piece left of the hole
        if (r > b) res.push_back({b, r});  // the piece right of the hole
    }
    return res;
}

void print(const string& what, const List& v) {
    int km = 0;
    cout << what << ":";
    for (auto [l, r] : v) {
        cout << " [" << l << "," << r << "]";
        km += r - l;
    }
    cout << "  (" << km << " km)\n";
}

int main() {
    List road = {{3, 10}, {12, 18}, {30, 34}, {40, 41}};
    print("start", road);
    road = insertOne(road, 9, 13);
    print("insert [9,13]", road);
    road = insertOne(road, 20, 25);
    print("insert [20,25]", road);
    road = insertOne(road, 25, 30);
    print("insert [25,30]", road);
    road = removeOne(road, 15, 22);
    print("remove [15,22]", road);
    road = removeOne(road, 26, 28);
    print("remove [26,28]", road);
}
