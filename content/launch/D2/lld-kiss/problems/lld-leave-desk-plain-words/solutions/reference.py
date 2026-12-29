from collections import deque


class LeaveDesk:
    NOTICE = {"casual": 2, "sick": 0, "earned": 7, "study": 20}
    LONGEST_WITHOUT_MANAGER = 3

    def __init__(self, balance):
        self._left = balance
        self._waiting = deque()

    def ask(self, kind, days, notice):
        if days > self._left:
            return "balance"
        if notice < self.NOTICE[kind]:
            return "notice"
        if days > self.LONGEST_WITHOUT_MANAGER:
            self._waiting.append(days)
            return "manager"
        self._left -= days
        return "approved"

    def settle(self, agreed):
        if not self._waiting:
            return "none"
        days = self._waiting.popleft()
        if not agreed:
            return "refused"
        if days > self._left:
            return "balance"
        self._left -= days
        return "approved"

    def left(self):
        return self._left


# ---- The program around your classes. ----
def main():
    desks = {}
    for _ in range(int(input())):
        command, name, *a = input().split()
        if command == "person":
            desks[name] = LeaveDesk(int(a[0]))
        elif command == "ask":
            print(desks[name].ask(a[0], int(a[1]), int(a[2])))
        elif command == "settle":
            print(desks[name].settle(a[0] == "yes"))
        else:
            print(desks[name].left())


main()
