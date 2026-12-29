class PlayerState:
    def name(self):
        raise NotImplementedError

    def press(self, player):
        raise NotImplementedError

    def skip(self, player):
        raise NotImplementedError

    def hold(self, player):
        raise NotImplementedError


class StoppedState(PlayerState):
    def name(self):
        return "stopped"

    def press(self, player):
        pass  # TODO: the buttons of every state, and the player

    def skip(self, player):
        pass

    def hold(self, player):
        pass


class PlayingState(PlayerState):
    def name(self):
        return "playing"

    def press(self, player):
        pass

    def skip(self, player):
        pass

    def hold(self, player):
        pass


class PausedState(PlayerState):
    def name(self):
        return "paused"

    def press(self, player):
        pass

    def skip(self, player):
        pass

    def hold(self, player):
        pass


class HeldState(PlayerState):
    def __init__(self, before):
        pass

    def name(self):
        return "held"

    def press(self, player):
        pass

    def skip(self, player):
        pass

    def hold(self, player):
        pass


class Player:
    def __init__(self, tracks):
        pass

    def press(self):
        pass

    def skip(self):
        pass

    def hold(self):
        pass

    def tracks(self):
        return 0

    def track(self):
        return 0

    def set_track(self, number):
        pass

    def state(self):
        return None

    def set_state(self, state):
        pass

    def show(self):
        return ""


# ---- The program around your classes. ----
class AdState(PlayerState):
    def __init__(self, skips, before):
        self.skips, self.before = skips, before

    def name(self):
        return "ad"

    def press(self, player):
        pass

    def skip(self, player):
        self.skips -= 1
        if self.skips == 0:
            player.set_state(self.before)

    def hold(self, player):
        player.set_state(HeldState(self))


def main():
    players = {}
    for _ in range(int(input())):
        name, who, *rest = input().split()
        if name == "player":
            players[who] = Player(int(rest[0]))
            continue
        player = players[who]
        if name == "press":
            player.press()
        elif name == "skip":
            player.skip()
        elif name == "hold":
            player.hold()
        else:
            player.set_state(AdState(int(rest[0]), player.state()))
        print(player.show())


main()
