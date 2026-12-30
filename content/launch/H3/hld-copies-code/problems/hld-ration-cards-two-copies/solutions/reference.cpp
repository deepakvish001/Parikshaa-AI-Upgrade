#include <bits/stdc++.h>
using namespace std;

long long leaf(long long card, long long kilos) {
    return (7919 * card + 104729 * kilos + 13) % 1000000007;
}

long long join(long long left, long long right) {
    return (31337 * left + 65537 * right + 101) % 1000000007;
}

// ask(part) gives the other office's hash of a part. The program counts the calls.
using Ask = function<long long(int)>;

class Copy {
    int size;
    vector<long long> tree;

    void mend(int part) { tree[part] = join(tree[2 * part], tree[2 * part + 1]); }

    // Add the differing cards of a part that is known to differ.
    void descend(int part, const Ask& ask, vector<int>& cards) {
        if (part >= size) {
            cards.push_back(part - size);
            return;
        }
        int left = 2 * part, right = left + 1;
        bool left_differs = ask(left) != tree[left];
        if (left_differs) descend(left, ask, cards);
        // When the left half agrees, it can only be the right one.
        if (!left_differs || ask(right) != tree[right]) descend(right, ask, cards);
    }

public:
    Copy(int size) : size(size), tree(2 * size) {
        for (int card = 0; card < size; card++) tree[size + card] = leaf(card, 0);
        for (int part = size - 1; part > 0; part--) mend(part);
    }

    void put(int card, int kilos) {
        int part = size + card;
        tree[part] = leaf(card, kilos);
        while (part > 1) mend(part /= 2);
    }

    long long hash(int part) { return tree[part]; }

    vector<int> differing(const Ask& ask) {
        vector<int> cards;
        if (ask(1) != tree[1]) descend(1, ask, cards);
        return cards;
    }
};

// ---- The program around your class. ----
int main() {
    int q, size, asked = 0;
    cin >> q >> size;
    Copy block(size), district(size);
    vector<int> kilos(size);  // what the block office holds
    Ask ask = [&](int part) {
        asked++;
        return district.hash(part);
    };
    for (int i = 1; i < q; i++) {
        string kind;
        int card, now;
        cin >> kind;
        if (kind == "roots") {
            cout << block.hash(1) << " " << district.hash(1) << "\n";
        } else if (kind == "compare") {
            asked = 0;
            vector<int> cards = block.differing(ask);
            cout << "cards";
            for (int c : cards) cout << " " << c;
            cout << (cards.empty() ? " -" : "") << "\nasked " << asked << "\n";
        } else if (kind == "fix") {
            cin >> card;
            district.put(card, kilos[card]);
        } else {
            cin >> card >> now;
            if (kind != "district") {
                kilos[card] = now;
                block.put(card, now);
            }
            if (kind != "block") district.put(card, now);
        }
    }
}
