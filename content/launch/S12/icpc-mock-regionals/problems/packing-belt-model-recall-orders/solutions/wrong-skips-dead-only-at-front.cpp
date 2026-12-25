#include <bits/stdc++.h>
using namespace std;

vector<int> serveBelt(int q, const vector<int>& kind, const vector<int>& model) {
    vector<int> belt, of(1, 0), cut(100001, 0), live(100001, 0), answer;
    int head = 0, left = 0;
    for (int i = 0; i < q; i++) {
        int k = kind[i], t = model[i];
        if (k == 1) {
            of.push_back(t);
            belt.push_back((int)of.size() - 1);  // viz: put
            live[t]++;
            left++;
        } else if (k == 4) {
            left -= live[t];  // viz: recall
            live[t] = 0;
            cut[t] = (int)of.size() - 1;
        } else {
            int taken = -1;
            while ((int)belt.size() > head && taken < 0) {
                int part;
                if (k == 2) {
                    part = belt[head++];
                } else {
                    part = belt.back();
                    belt.pop_back();
                }
                if (k == 3 || part > cut[of[part]]) {
                    taken = part;
                    live[of[part]]--;
                    left--;
                }
            }
            answer.push_back(taken);  // viz: take
        }
    }
    answer.push_back(left);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> kind(q), model(q);
    for (int i = 0; i < q; i++) cin >> kind[i] >> model[i];
    vector<int> answer = serveBelt(q, kind, model);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
