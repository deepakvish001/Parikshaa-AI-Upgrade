#include <bits/stdc++.h>
using namespace std;

long long samePairs(vector<long long>& keys) {
    sort(keys.begin(), keys.end());
    long long pairs = 0, run = 0;
    for (size_t i = 0; i < keys.size(); i++) {
        run = (i > 0 && keys[i] == keys[i - 1]) ? run + 1 : 0;
        pairs += run;
    }
    return pairs;
}

long long countPairs(const vector<array<int, 3>>& boxes) {
    const long long B = 100001;
    vector<long long> one, two, three;
    for (array<int, 3> box : boxes) {
        sort(box.begin(), box.end());
        long long a = box[0], b = box[1], c = box[2];
        one.push_back(a);
        one.push_back(b);
        one.push_back(c);
        two.push_back(a * B + b);
        two.push_back(a * B + c);
        two.push_back(b * B + c);
        three.push_back((a * B + b) * B + c);  // viz: box
    }
    return samePairs(one) - 2 * samePairs(two) + 3 * samePairs(three);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> boxes(n);
    for (auto& box : boxes) cin >> box[0] >> box[1] >> box[2];
    cout << countPairs(boxes) << '\n';
    return 0;
}
