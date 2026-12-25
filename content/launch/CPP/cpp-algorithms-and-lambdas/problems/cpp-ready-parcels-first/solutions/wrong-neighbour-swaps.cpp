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
    auto group = [](const Parcel& p) { return !p.ready ? 2 : p.express ? 0 : 1; };
    for (size_t pass = 0; pass + 1 < line.size(); pass++) {
        bool moved = false;
        for (size_t i = 0; i + 1 < line.size() - pass; i++) {
            if (group(line[i]) > group(line[i + 1])) {
                swap(line[i], line[i + 1]);
                moved = true;
            }
        }
        if (!moved) break;
    }
    int a = 0, b = 0;
    for (const Parcel& p : line) {
        a += group(p) == 0;
        b += group(p) < 2;
    }
    return {a, b};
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
