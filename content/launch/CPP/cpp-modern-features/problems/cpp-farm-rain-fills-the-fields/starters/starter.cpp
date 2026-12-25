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

// Write rainDay here.
pair<int, long long> rainDay(vector<Field>& fields, int rain) {
    return {0, 0};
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
