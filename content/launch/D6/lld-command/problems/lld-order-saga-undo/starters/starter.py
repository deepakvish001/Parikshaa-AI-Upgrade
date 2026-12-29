class Step:
    def name(self):
        raise NotImplementedError

    def act(self):
        raise NotImplementedError

    def undo(self):
        raise NotImplementedError


class Patient(Step):
    def __init__(self, step, tries):
        pass  # TODO

    def name(self):
        return ""

    def act(self):
        return False

    def undo(self):
        return False


class Saga:
    def add(self, step):
        return False

    def run(self):
        return ""

    def cancel(self):
        return False

    def retry(self):
        return 0

    def state(self):
        return ""

    def failed_at(self):
        return ""

    def stuck(self):
        return []


# ---- The program around your classes. ----
diary = []


class Errand(Step):
    def __init__(self, name, a, u):
        self._name, self.a, self.u = name, a, u

    def name(self):
        return self._name

    def act(self):
        self.a -= 1
        diary.append(("!" if self.a >= 0 else "+") + self._name)
        return self.a < 0

    def undo(self):
        self.u -= 1
        diary.append(("?" if self.u >= 0 else "-") + self._name)
        return self.u < 0


def main():
    orders = {o: Saga() for o in ("o1", "o2", "o3")}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "diary":
            print(" ".join(diary) or "-")
            diary.clear()
            continue
        saga = orders[a[0]]
        if name == "new":
            orders[a[0]] = Saga()
        elif name in ("step", "patient"):
            step = Errand(a[1], int(a[2]), int(a[3]))
            if name == "patient":
                step = Patient(step, int(a[4]))
            print("ok" if saga.add(step) else "late")
        elif name == "run":
            print(saga.run())
        elif name == "cancel":
            print("yes" if saga.cancel() else "no")
        elif name == "retry":
            print(saga.retry())
        elif name == "state":
            print(saga.state())
        elif name == "failed":
            print(saga.failed_at() or "-")
        else:
            names = saga.stuck()
            print(" ".join(names) or "-")
            names.clear()


main()
