#include <bits/stdc++.h>
using namespace std;

int rows_, cols_, best;
int height_[16];

void fill(int used) {
    if (used >= best) return;
    int low = *min_element(height_, height_ + cols_);
    if (low == rows_) {
        best = used;
        return;
    }
    if (used + 1 >= best) return;
    int left = 0;
    while (height_[left] != low) left++;
    int widest = 1;
    while (left + widest < cols_ && widest < rows_ - low && height_[left + widest] == low) widest++;
    for (int side = widest; side >= 1; side--) {
        for (int i = left; i < left + side; i++) height_[i] = low + side;
        fill(used + 1);  // viz: put
        for (int i = left; i < left + side; i++) height_[i] = low;
    }
}

// Return the fewest square posters that cover an n by m wall exactly.
int fewestPosters(int n, int m) {
    rows_ = n > m ? n : m;
    cols_ = n > m ? m : n;
    best = rows_ * cols_;
    for (int i = 0; i < cols_; i++) height_[i] = 0;
    fill(0);
    return best;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n, m;
        cin >> n >> m;
        cout << fewestPosters(n, m) << '\n';
    }
    return 0;
}
