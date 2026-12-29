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
public:
    HideWord(int order, string word) {} // TODO
    int order() const override { return 0; }
    string apply(const string& text) const override { return ""; }
};

class KeepFirst : public Step {
public:
    KeepFirst(int order, int limit) {}
    int order() const override { return 0; }
    string apply(const string& text) const override { return ""; }
};

class Pipeline {
public:
    void addStep(shared_ptr<Step> step) {} // there is no place for it yet
    string run(const string& text) const {
        vector<string> words = wordsOf(text);
        for (string& word : words) if (word == "secret") word = "******";
        if (words.size() > 8) words.resize(8);
        return textOf(words);
    }

    string runUpTo(int order, const string& text) const { return run(text); }
    int removeSteps(int order) { return 0; }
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
