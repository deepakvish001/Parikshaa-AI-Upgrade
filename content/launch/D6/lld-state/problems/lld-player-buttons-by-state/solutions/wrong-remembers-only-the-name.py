class PlayerState:
    def name(self):
        raise NotImplementedError

    def press(self, player):
        raise NotImplementedError

    def skip(self, player):
        raise NotImplementedError

    def hold(self, player):
        raise NotImplementedError


class LiveState(PlayerState):
    """What stopped, playing and paused have in common."""

    def hold(self, player):
        player.set_state(HeldState(self))


class StoppedState(LiveState):
    def name(self):
        return "stopped"

    def press(self, player):
        player.set_state(PlayingState())

    def skip(self, player):
        player.set_track(player.track() % player.tracks() + 1)


class PlayingState(LiveState):
    def name(self):
        return "playing"

    def press(self, player):
        player.set_state(PausedState())

    def skip(self, player):
        if player.track() == player.tracks():
            player.set_state(StoppedState())
        player.set_track(player.track() % player.tracks() + 1)


class PausedState(LiveState):
    def name(self):
        return "paused"

    def press(self, player):
        player.set_state(PlayingState())

    def skip(self, player):
        player.set_state(StoppedState())
        player.set_track(1)


class HeldState(PlayerState):
    def __init__(self, before):
        kinds = {"playing": PlayingState, "paused": PausedState}
        self._before = kinds.get(before.name(), StoppedState)()

    def name(self):
        return "held"

    def press(self, player):
        pass

    def skip(self, player):
        pass

    def hold(self, player):
        player.set_state(self._before)


class Player:
    def __init__(self, tracks):
        self._tracks = tracks
        self._track = 1
        self._state = StoppedState()

    def press(self):
        self._state.press(self)

    def skip(self):
        self._state.skip(self)

    def hold(self):
        self._state.hold(self)

    def tracks(self):
        return self._tracks

    def track(self):
        return self._track

    def set_track(self, number):
        self._track = number

    def state(self):
        return self._state

    def set_state(self, state):
        self._state = state

    def show(self):
        return f"{self._state.name()} {self._track}"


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
