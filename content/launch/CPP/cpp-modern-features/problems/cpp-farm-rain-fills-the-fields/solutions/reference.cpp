#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;

struct Field {
    string name;
    int water;
    int limit;
};

pair<int, long long> rainDay(vector<Field>& fields, int rain) {
    int full = 0;
    long long spilled = 0;
    for (auto& [name, water, limit] : fields) {
        water += rain;
        if (water > limit) {
            spilled += water - limit;
            water = limit;
        }
        if (water < 0) water = 0;
        if (water == limit) full++;
    }
    return {full, spilled};
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<Field> fields(n);
    for (auto& [name, water, limit] : fields) cin >> name >> water >> limit;
    while (q--) {
        int rain;
        cin >> rain;
        auto [full, spilled] = rainDay(fields, rain);
        cout << full << ' ' << spilled << '\n';
    }
    for (const auto& [name, water, limit] : fields) cout << name << ' ' << water << '\n';
    return 0;
}
