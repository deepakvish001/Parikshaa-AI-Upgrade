#include <bits/stdc++.h>
using namespace std;

struct RandomSource {
    virtual ~RandomSource() = default;
    virtual int next(int limit) = 0;
};

class SeededSource : public RandomSource {
public:
    explicit SeededSource(int seed) {} // TODO
    int next(int limit) override { return 0; }
};

class LuckyDraw {
public:
    explicit LuckyDraw(shared_ptr<RandomSource> source) {}
    int enter(const string& name, int coupons) { return 0; }
    string draw() { return ""; }
    vector<string> winners() const { return {}; }
};

// ---- The program around your classes. ----
class FixedSource : public RandomSource {
    vector<int> numbers;
    int at = 0;

public:
    explicit FixedSource(vector<int> numbers) : numbers(move(numbers)) {}
    int next(int limit) override { return numbers[at++ % 3] % limit; }
};

struct NotedSource : public RandomSource {
    shared_ptr<RandomSource> inner;
    vector<string> asked;
    explicit NotedSource(shared_ptr<RandomSource> inner) : inner(move(inner)) {}
    int next(int limit) override {
        asked.push_back(to_string(limit));
        return inner->next(limit);
    }
};

void show(const vector<string>& list) {
    if (list.empty()) cout << "-";
    for (size_t i = 0; i < list.size(); i++) cout << (i ? " " : "") << list[i];
    cout << "\n";
}

int main() {
    int q;
    cin >> q;
    auto source = make_shared<NotedSource>(make_shared<SeededSource>(1));
    auto box = make_unique<LuckyDraw>(source);
    while (q--) {
        string name, who;
        int a, b, c;
        cin >> name;
        if (name == "seeded") {
            cin >> a;
            source = make_shared<NotedSource>(make_shared<SeededSource>(a));
            box = make_unique<LuckyDraw>(source);
        } else if (name == "fixed") {
            cin >> a >> b >> c;
            source = make_shared<NotedSource>(make_shared<FixedSource>(vector<int>{a, b, c}));
            box = make_unique<LuckyDraw>(source);
        } else if (name == "enter") {
            cin >> who >> a;
            cout << box->enter(who, a) << "\n";
        } else if (name == "draw") cout << box->draw() << "\n";
        else show(name == "winners" ? box->winners() : source->asked);
    }
}
