#include <bits/stdc++.h>
using namespace std;

struct Step {
    virtual ~Step() = default;
    virtual int order() const = 0;
    virtual string apply(const string& text) const = 0;
};

vector<string> wordsOf(const string& text) {
    istringstream in(text);
    return {istream_iterator<string>(in), istream_iterator<string>()};
}

string textOf(const vector<string>& words) {
    string text;
    for (const string& word : words) text += (text.empty() ? "" : " ") + word;
    return text;
}

class HideWord : public Step {
    int number;
    string word;

public:
    HideWord(int order, string word) : number(order), word(move(word)) {}
    int order() const override { return number; }
    string apply(const string& text) const override {
        vector<string> words = wordsOf(text);
        for (string& each : words) if (each == word) each = string(word.size(), '*');
        return textOf(words);
    }
};

class KeepFirst : public Step {
    int number, limit;

public:
    KeepFirst(int order, int limit) : number(order), limit(limit) {}
    int order() const override { return number; }
    string apply(const string& text) const override {
        vector<string> words = wordsOf(text);
        if ((int)words.size() > limit) words.resize(limit);
        return textOf(words);
    }
};

class Pipeline {
    vector<shared_ptr<Step>> steps; // sorted by number, equal ones in the order of adding

public:
    void addStep(shared_ptr<Step> step) {
        steps.push_back(move(step));
        stable_sort(steps.begin(), steps.end(), [](const auto& a, const auto& b) { return a->order() < b->order(); });
    }
    string run(const string& text) const { return runUpTo(INT_MAX, text); }
    string runUpTo(int order, string text) const {
        for (const auto& step : steps) if (step->order() <= order) text = step->apply(text);
        return text;
    }
    int removeSteps(int order) {
        size_t before = steps.size();
        steps.erase(remove_if(steps.begin(), steps.end(), [&](const auto& s) { return s->order() == order; }), steps.end());
        return before - steps.size();
    }
};

// ---- The program around your classes. ----
class FlipWords : public Step {
    int number;

public:
    explicit FlipWords(int order) : number(order) {}
    int order() const override { return number; }
    string apply(const string& text) const override {
        vector<string> words = wordsOf(text);
        reverse(words.begin(), words.end());
        return textOf(words);
    }
};

class CountWords : public Step {
    int number;

public:
    explicit CountWords(int order) : number(order) {}
    int order() const override { return number; }
    string apply(const string& text) const override { return text + " " + to_string(wordsOf(text).size()); }
};

string readText() {
    int k;
    cin >> k;
    vector<string> words(k);
    for (string& word : words) cin >> word;
    return textOf(words);
}

int main() {
    int q;
    cin >> q;
    Pipeline pipeline;
    while (q--) {
        string command, word;
        int order, limit;
        cin >> command;
        if (command == "new") { pipeline = Pipeline(); continue; }
        if (command == "run") { cout << pipeline.run(readText()) << "\n"; continue; }
        cin >> order;
        if (command == "hide") { cin >> word; pipeline.addStep(make_shared<HideWord>(order, word)); }
        else if (command == "keep") { cin >> limit; pipeline.addStep(make_shared<KeepFirst>(order, limit)); }
        else if (command == "flip") pipeline.addStep(make_shared<FlipWords>(order));
        else if (command == "count") pipeline.addStep(make_shared<CountWords>(order));
        else if (command == "remove") cout << pipeline.removeSteps(order) << "\n";
        else cout << pipeline.runUpTo(order, readText()) << "\n";
    }
}
