#include <bits/stdc++.h>
using namespace std;

struct Frame {
    virtual ~Frame() = default;
    virtual int width() const = 0;
    virtual int height() const = 0;
    virtual int price() const = 0;
    virtual shared_ptr<Frame> withWidth(int w) const = 0;
    virtual shared_ptr<Frame> withHeight(int h) const = 0;
};

class PhotoFrame : public Frame {
    int wide, high;

public:
    PhotoFrame(int width, int height) : wide(width), high(height) {}
    int width() const override { return wide; }
    int height() const override { return high; }
    int price() const override { return 6 * (wide + high) + 20; }
    shared_ptr<Frame> withWidth(int w) const override { return make_shared<PhotoFrame>(w, high); }
    shared_ptr<Frame> withHeight(int h) const override { return make_shared<PhotoFrame>(wide, h); }
};

class SquareFrame : public Frame {
    int side;

    shared_ptr<Frame> sized(int w, int h) const {
        if (w == h) return make_shared<SquareFrame>(side);
        return make_shared<PhotoFrame>(w, h);
    }

public:
    explicit SquareFrame(int side) : side(side) {}
    int width() const override { return side; }
    int height() const override { return side; }
    int price() const override { return 12 * side; }
    shared_ptr<Frame> withWidth(int w) const override { return sized(w, side); }
    shared_ptr<Frame> withHeight(int h) const override { return sized(side, h); }
};

// ---- The program around your classes. ----
string fit(const Frame& frame, int w, int h) {
    auto fitted = frame.withWidth(w)->withHeight(h);
    return fitted->width() == w && fitted->height() == h ? to_string(fitted->price()) : "broken";
}

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Frame>> frames;
    while (q--) {
        string what, name, old;
        int a, b;
        cin >> what >> name;
        if (what == "photo") { cin >> a >> b; frames[name] = make_shared<PhotoFrame>(a, b); }
        else if (what == "square") { cin >> a; frames[name] = make_shared<SquareFrame>(a); }
        else if (what == "wide") { cin >> old >> a; auto f = frames[old]->withWidth(a); frames[name] = f; }
        else if (what == "high") { cin >> old >> a; auto f = frames[old]->withHeight(a); frames[name] = f; }
        else if (what == "show") {
            auto f = frames[name];
            cout << f->width() << " " << f->height() << " " << f->price() << "\n";
        } else { cin >> a >> b; cout << fit(*frames[name], a, b) << "\n"; }
    }
}
