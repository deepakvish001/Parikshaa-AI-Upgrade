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
public:
    void add(shared_ptr<const Message> message) {} // TODO
    void visit(MessageVisitor& visitor) const {}
};

class CountVisitor : public MessageVisitor {
public:
    void visitText(const TextMessage& message) override {}
    void visitVoice(const VoiceMessage& message) override {}
    void visitForward(const ForwardMessage& message) override {}
    int texts() const { return 0; }
    int voices() const { return 0; }
    int forwards() const { return 0; }
};

class SearchVisitor : public MessageVisitor {
public:
    explicit SearchVisitor(string word) {}
    void visitText(const TextMessage& message) override {}
    void visitVoice(const VoiceMessage& message) override {}
    void visitForward(const ForwardMessage& message) override {}
    vector<int> found() const { return {}; }
};

class ExportVisitor : public MessageVisitor {
public:
    void visitText(const TextMessage& message) override {}
    void visitVoice(const VoiceMessage& message) override {}
    void visitForward(const ForwardMessage& message) override {}
    vector<string> lines() const { return {}; }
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
