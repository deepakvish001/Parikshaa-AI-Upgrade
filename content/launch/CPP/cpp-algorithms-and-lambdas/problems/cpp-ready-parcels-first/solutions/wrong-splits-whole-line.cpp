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

pair<int, int> arrange(vector<Parcel>& line) {
    auto held = stable_partition(line.begin(), line.end(), [](const Parcel& p) { return p.ready == 1; });
    auto normal = stable_partition(line.begin(), line.end(), [](const Parcel& p) { return p.express == 1; });
    return {int(normal - line.begin()), int(held - line.begin())};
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
