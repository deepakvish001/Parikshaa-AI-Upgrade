#include <bits/stdc++.h>
using namespace std;

struct RandomSource {
    virtual ~RandomSource() = default;
    virtual int next(int limit) = 0;
};

class SeededSource : public RandomSource {
    int number;

public:
    explicit SeededSource(int seed) : number(seed) {}
    int next(int limit) override {
        number = (number * 75 + 74) % 65537;
        return number % limit;
    }
};

class LuckyDraw {
    shared_ptr<RandomSource> source;
    vector<pair<string, int>> box;
    vector<string> won;

public:
    explicit LuckyDraw(shared_ptr<RandomSource> source) : source(move(source)) {}
    int enter(const string& name, int coupons) {
        if (find(won.begin(), won.end(), name) != won.end()) return 0;
        for (auto& person : box)
            if (person.first == name) return person.second += coupons;
        box.push_back({name, coupons});
        return coupons;
    }
    string draw() {
        if (box.empty()) return "-";
        int all = 0;
        for (const auto& person : box) all += person.second;
        int place = source->next(all);
        size_t at = 0;
        while (place >= box[at].second) place -= box[at++].second;
        won.push_back(box[at].first);
        box.erase(box.begin() + at);
        return won.back();
    }
    vector<string> winners() const { return won; }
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
