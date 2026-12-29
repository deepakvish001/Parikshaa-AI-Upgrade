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
public:
    explicit Player(int tracks); // written below, where StoppedState is known
    void press() {} // TODO: the player, and the buttons of every state
    void skip() {}
    void hold() {}
    int tracks() const { return 0; }
    int track() const { return 0; }
    void setTrack(int number) {}
    shared_ptr<PlayerState> state() const { return nullptr; }
    void setState(shared_ptr<PlayerState> state) {}
    string show() const { return ""; }
};

class HeldState : public PlayerState {
public:
    explicit HeldState(shared_ptr<PlayerState> before) {}
    string name() const override { return "held"; }
    void press(Player& player) override {}
    void skip(Player& player) override {}
    void hold(Player& player) override {}
};

class StoppedState : public PlayerState {
public:
    string name() const override { return "stopped"; }
    void press(Player& player) override;
    void skip(Player& player) override {}
    void hold(Player& player) override {}
};

class PausedState : public PlayerState {
public:
    string name() const override { return "paused"; }
    void press(Player& player) override;
    void skip(Player& player) override {}
    void hold(Player& player) override {}
};

class PlayingState : public PlayerState {
public:
    string name() const override { return "playing"; }
    void press(Player& player) override {}
    void skip(Player& player) override {}
    void hold(Player& player) override {}
};

void StoppedState::press(Player& player) {}
void PausedState::press(Player& player) {}
Player::Player(int tracks) {}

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
