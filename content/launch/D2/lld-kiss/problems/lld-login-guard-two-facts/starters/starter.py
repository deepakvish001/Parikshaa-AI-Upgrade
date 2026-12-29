class LoginGuard:
    def __init__(self, limit, wait):
        self.first_wrong = False
        self.second_wrong = False
        self.third_wrong = False
        self.is_locked = False
        self.time_known = False
        self.just_opened = False
        self.lock_time = 0

    def try_login(self, right, now):
        if self.is_locked and self.time_known:
            if now - self.lock_time < 30:
                return "locked"
            self.is_locked = False
            self.time_known = False
            self.just_opened = True
        if self.just_opened:
            self.first_wrong = self.second_wrong = self.third_wrong = False
            self.just_opened = False
        if right:
            self.first_wrong = self.second_wrong = False
            return "in"
        if not self.first_wrong:
            self.first_wrong = True
        elif not self.second_wrong:
            self.second_wrong = True
        else:
            self.third_wrong = True
        if self.third_wrong:
            self.is_locked = True
            self.time_known = True
            self.lock_time = now
        return "wrong"

    def seconds_left(self, now):
        return 0  # TODO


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
