#include <bits/stdc++.h>
using namespace std;

class TextMessage;
class VoiceMessage;
class ForwardMessage;

struct MessageVisitor {
    virtual ~MessageVisitor() = default;
    virtual void visitText(const TextMessage& message) = 0;
    virtual void visitVoice(const VoiceMessage& message) = 0;
    virtual void visitForward(const ForwardMessage& message) = 0;
};

struct Message {
    virtual ~Message() = default;
    virtual void accept(MessageVisitor& visitor) const = 0;
};

class TextMessage : public Message {
    string sender_;
    vector<string> words_;

public:
    TextMessage(string sender, vector<string> words) : sender_(sender), words_(words) {}
    const string& sender() const { return sender_; }
    const vector<string>& words() const { return words_; }
    void accept(MessageVisitor& visitor) const override { visitor.visitText(*this); }
};

class VoiceMessage : public Message {
    string sender_;
    int seconds_;

public:
    VoiceMessage(string sender, int seconds) : sender_(sender), seconds_(seconds) {}
    const string& sender() const { return sender_; }
    int seconds() const { return seconds_; }
    void accept(MessageVisitor& visitor) const override { visitor.visitVoice(*this); }
};

class ForwardMessage : public Message {
    string sender_;
    shared_ptr<const Message> inner_;

public:
    ForwardMessage(string sender, shared_ptr<const Message> inner) : sender_(sender), inner_(inner) {}
    const string& sender() const { return sender_; }
    const Message& inner() const { return *inner_; }
    void accept(MessageVisitor& visitor) const override { visitor.visitForward(*this); }
};

class Inbox {
    vector<shared_ptr<const Message>> messages;

public:
    void add(shared_ptr<const Message> message) { messages.push_back(move(message)); }
    void visit(MessageVisitor& visitor) const {
        for (const auto& message : messages) message->accept(visitor);
    }
};

class CountVisitor : public MessageVisitor {
    int textCount = 0, voiceCount = 0, forwardCount = 0;

public:
    void visitText(const TextMessage&) override { textCount++; }
    void visitVoice(const VoiceMessage&) override { voiceCount++; }
    void visitForward(const ForwardMessage&) override { forwardCount++; }
    int texts() const { return textCount; }
    int voices() const { return voiceCount; }
    int forwards() const { return forwardCount; }
};

class SearchVisitor : public MessageVisitor {
    string word;
    int place = 0;
    vector<int> places;

    void take(bool holds) {
        place++;
        if (holds) places.push_back(place);
    }

public:
    explicit SearchVisitor(string word) : word(move(word)) {}
    void visitText(const TextMessage& message) override {
        const auto& words = message.words();
        take(std::find(words.begin(), words.end(), word) != words.end());
    }
    void visitVoice(const VoiceMessage&) override { take(false); }
    void visitForward(const ForwardMessage& message) override {
        SearchVisitor inside(word);
        message.inner().accept(inside);
        take(!inside.found().empty());
    }
    vector<int> found() const { return places; }
};

class ExportVisitor : public MessageVisitor {
    vector<string> all;

public:
    void visitText(const TextMessage& message) override {
        string line = message.sender() + ":";
        for (size_t i = 0; i < message.words().size(); i++) line += (i ? "+" : "") + message.words()[i];
        all.push_back(line);
    }
    void visitVoice(const VoiceMessage& message) override {
        all.push_back(message.sender() + ":[" + to_string(message.seconds()) + "s]");
    }
    void visitForward(const ForwardMessage& message) override {
        ExportVisitor inside;
        message.inner().accept(inside);
        all.push_back(message.sender() + ">" + inside.lines()[0]);
    }
    vector<string> lines() const { return all; }
};

// ---- The program around your classes. ----
struct PeopleVisitor : public MessageVisitor {
    set<string> people;
    void visitText(const TextMessage& message) override { people.insert(message.sender()); }
    void visitVoice(const VoiceMessage& message) override { people.insert(message.sender()); }
    void visitForward(const ForwardMessage& message) override {
        people.insert(message.sender());
        message.inner().accept(*this);
    }
};

template <class List>
void show(const List& items) {
    const char* gap = "";
    for (const auto& item : items) {
        cout << gap << item;
        gap = " ";
    }
    cout << (items.empty() ? "-\n" : "\n");
}

int main() {
    int q;
    cin >> q;
    vector<string> order = {"main"};
    map<string, Inbox> boxes;
    map<string, vector<shared_ptr<const Message>>> sent;
    string at = "main";
    boxes[at];
    while (q--) {
        string name, who;
        int n;
        cin >> name;
        shared_ptr<const Message> message;
        if (name == "inbox") {
            cin >> at;
            if (!boxes.count(at)) order.push_back(at);
            boxes[at];
        } else if (name == "text") {
            cin >> who >> n;
            vector<string> words(n);
            for (string& w : words) cin >> w;
            message = make_shared<TextMessage>(who, words);
        } else if (name == "voice") {
            cin >> who >> n;
            message = make_shared<VoiceMessage>(who, n);
        } else if (name == "forward") {
            cin >> who >> n;
            message = make_shared<ForwardMessage>(who, sent[at][n - 1]);
        } else if (name == "count") {
            CountVisitor v;
            boxes[at].visit(v);
            show(vector<int>{v.texts(), v.voices(), v.forwards()});
        } else if (name == "export") {
            ExportVisitor v;
            boxes[at].visit(v);
            show(v.lines());
        } else if (name == "people") {
            PeopleVisitor v;
            boxes[at].visit(v);
            show(v.people);
        } else {
            cin >> who;
            SearchVisitor v(who);
            if (name == "search") boxes[at].visit(v);
            else for (const string& one : order) boxes[one].visit(v);
            show(v.found());
        }
        if (message) {
            sent[at].push_back(message);
            boxes[at].add(message);
        }
    }
}
