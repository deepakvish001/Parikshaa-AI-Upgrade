class Gates:
    def __init__(self, school):
        self.school, self.opened = school, False

    def is_open(self):
        return self.opened

    def open(self):
        self.opened = True
        print(self.school, "gates open")


class Lights:
    def __init__(self, school):
        self.school, self.lit = school, set()

    def is_on(self, room):
        return room in self.lit

    def on(self, room):
        self.lit.add(room)
        print(self.school, "light", room)


class Bell:
    def __init__(self, school):
        self.school = school

    def ring(self, times):
        print(self.school, "bell", times)


class SchoolMorning:
    def __init__(self, gates, lights, bell, rooms):
        self._gates, self._lights, self._bell = gates, lights, bell
        self._rooms = rooms

    def start(self):
        if self._gates.is_open():
            self._bell.ring(3)
            return 0
        self._gates.open()
        switched = 0
        for room in range(1, self._rooms + 1):
            if not self._lights.is_on(room):
                self._lights.on(room)
                switched += 1
        self._bell.ring(3)
        return switched


# ---- The program around your classes. ----
def main():
    schools = {}
    for _ in range(int(input())):
        command, name, *rest = input().split()
        if command == "school":
            gates, lights = Gates(name), Lights(name)
            schools[name] = (gates, lights, SchoolMorning(gates, lights, Bell(name), int(rest[0])))
            continue
        gates, lights, morning = schools[name]
        if command == "start":
            print(name, "lit", morning.start())
        elif command == "guard":
            gates.opened = True
        elif command == "hand":
            lights.lit ^= {int(rest[0])}
        else:
            gates.opened = False
            lights.lit.clear()


main()
