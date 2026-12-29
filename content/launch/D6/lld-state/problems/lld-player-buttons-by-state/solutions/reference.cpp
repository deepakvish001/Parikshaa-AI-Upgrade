#include <bits/stdc++.h>
using namespace std;

class Player;

struct PlayerState {
    virtual ~PlayerState() = default;
    virtual string name() const = 0;
    virtual void press(Player& player) = 0;
    virtual void skip(Player& player) = 0;
    virtual void hold(Player& player) = 0;
};

class Player {
    int trackCount, number = 1;
    shared_ptr<PlayerState> now;

public:
    explicit Player(int tracks);
    // The copy keeps the state alive while it puts another one in its place.
    void press() { auto same = now; same->press(*this); }
    void skip() { auto same = now; same->skip(*this); }
    void hold() { auto same = now; same->hold(*this); }
    int tracks() const { return trackCount; }
    int track() const { return number; }
    void setTrack(int value) { number = value; }
    shared_ptr<PlayerState> state() const { return now; }
    void setState(shared_ptr<PlayerState> state) { now = state; }
    string show() const { return now->name() + " " + to_string(number); }
};

class HeldState : public PlayerState {
    shared_ptr<PlayerState> before;

public:
    explicit HeldState(shared_ptr<PlayerState> before) : before(before) {}
    string name() const override { return "held"; }
    void press(Player&) override {}
    void skip(Player&) override {}
    void hold(Player& player) override { player.setState(before); }
};

struct LiveState : PlayerState {
    void hold(Player& player) override { player.setState(make_shared<HeldState>(player.state())); }
};

class StoppedState : public LiveState {
public:
    string name() const override { return "stopped"; }
    void press(Player& player) override;
    void skip(Player& player) override { player.setTrack(player.track() % player.tracks() + 1); }
};

class PausedState : public LiveState {
public:
    string name() const override { return "paused"; }
    void press(Player& player) override;
    void skip(Player& player) override {
        player.setState(make_shared<StoppedState>());
        player.setTrack(1);
    }
};

class PlayingState : public LiveState {
public:
    string name() const override { return "playing"; }
    void press(Player& player) override { player.setState(make_shared<PausedState>()); }
    void skip(Player& player) override {
        if (player.track() == player.tracks()) player.setState(make_shared<StoppedState>());
        player.setTrack(player.track() % player.tracks() + 1);
    }
};

void StoppedState::press(Player& player) { player.setState(make_shared<PlayingState>()); }
void PausedState::press(Player& player) { player.setState(make_shared<PlayingState>()); }
Player::Player(int tracks) : trackCount(tracks), now(make_shared<StoppedState>()) {}

// ---- The program around your classes. ----
class AdState : public PlayerState {
    int skips;
    shared_ptr<PlayerState> before;

public:
    AdState(int skips, shared_ptr<PlayerState> before) : skips(skips), before(before) {}
    string name() const override { return "ad"; }
    void press(Player&) override {}
    void skip(Player& player) override {
        if (--skips == 0) player.setState(before);
    }
    void hold(Player& player) override { player.setState(make_shared<HeldState>(player.state())); }
};

int main() {
    int q, number;
    cin >> q;
    map<string, shared_ptr<Player>> players;
    while (q--) {
        string name, who;
        cin >> name >> who;
        if (name == "player") { cin >> number; players[who] = make_shared<Player>(number); continue; }
        Player& player = *players[who];
        if (name == "press") player.press();
        else if (name == "skip") player.skip();
        else if (name == "hold") player.hold();
        else { cin >> number; player.setState(make_shared<AdState>(number, player.state())); }
        cout << player.show() << "\n";
    }
}
