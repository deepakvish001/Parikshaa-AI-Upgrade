class LoginGuard:
    def __init__(self, limit, wait):
        self._limit, self._wait = limit, wait
        self._wrong_tries = 0
        self._locked_until = 0

    def try_login(self, right, now):
        if self.seconds_left(now) > 0:
            return "locked"
        if right:
            self._wrong_tries = 0
            return "in"
        self._wrong_tries += 1
        if self._wrong_tries >= self._limit:
            self._locked_until = now + self._wait
            self._wrong_tries = 0
        return "wrong"

    def seconds_left(self, now):
        return max(0, self._locked_until - now)


# ---- The program around your classes. ----
def main():
    guards = {}
    for _ in range(int(input())):
        command, name, *rest = input().split()
        a = [int(x) for x in rest]
        if command == "guard":
            guards[name] = LoginGuard(a[0], a[1])
        elif command == "left":
            print(guards[name].seconds_left(a[0]))
        else:
            print(guards[name].try_login(command == "right", a[0]))


main()
