#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

struct Parcel {
    int code;
    int ready;
    int express;
};

// Reorder the line and return {size of group 1, number of ready parcels}.
pair<int, int> arrange(vector<Parcel>& line) {
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Parcel> line(n);
    for (Parcel& p : line) cin >> p.code >> p.ready >> p.express;
    pair<int, int> r = arrange(line);
    cout << r.first << ' ' << r.second << '\n';
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << line[i].code;
    cout << '\n';
    return 0;
}
