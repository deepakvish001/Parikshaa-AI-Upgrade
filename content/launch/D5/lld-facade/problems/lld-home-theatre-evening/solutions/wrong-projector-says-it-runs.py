class Lights:
    def __init__(self, hall):
        self.hall, self.now = hall, 100

    def level(self):
        return self.now

    def dim(self, level):
        self.now = level
        print(self.hall, "lights", level)


class Machine:
    def __init__(self, hall, name):
        self.hall, self.name, self.running = hall, name, False

    def is_on(self):
        return self.running

    def on(self):
        self.running = True
        print(self.hall, self.name, "on")

    def off(self):
        self.running = False
        print(self.hall, self.name, "off")


class Player:
    def __init__(self, hall):
        self.hall = hall

    def play(self, film):
        print(self.hall, "play", film)

    def stop(self):
        print(self.hall, "player stop")


class HomeTheatre:
    def __init__(self, lights, projector, sound, player):
        self._lights, self._player = lights, player
        self._machines = [projector, sound]
        self._running = False
        self._old_level = 0
        self._switched = []

    def start(self, film):
        if self._machines[0].is_on():
            return False
        self._running = True
        self._old_level = self._lights.level()
        self._lights.dim(10)
        self._switched = [m for m in self._machines if not m.is_on()]
        for machine in self._switched:
            machine.on()
        self._player.play(film)
        return True

    def stop(self):
        if not self._running:
            return False
        self._running = False
        self._player.stop()
        for machine in reversed(self._switched):
            if machine.is_on():
                machine.off()
        self._lights.dim(self._old_level)
        return True


# ---- The program around your classes. ----
def main():
    halls = {}
    for _ in range(int(input())):
        command, *rest = input().split()
        if command == "hall":
            name = rest[0]
            if name not in halls:
                parts = Lights(name), Machine(name, "projector"), Machine(name, "sound")
                halls[name] = (*parts, HomeTheatre(*parts, Player(name)))
            lights, projector, sound, theatre = halls[name]
        elif command == "start":
            print("started" if theatre.start(rest[0]) else "refused")
        elif command == "stop":
            print("stopped" if theatre.stop() else "refused")
        elif command == "lights":
            lights.now = int(rest[0])
        else:
            machine = projector if command == "projector" else sound
            machine.running = not machine.running


main()
