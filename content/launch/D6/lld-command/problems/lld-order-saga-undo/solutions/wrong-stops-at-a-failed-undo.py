class Step:
    def name(self):
        raise NotImplementedError

    def act(self):
        raise NotImplementedError

    def undo(self):
        raise NotImplementedError


class Patient(Step):
    def __init__(self, step, tries):
        self._step, self._tries = step, tries

    def name(self):
        return self._step.name()

    def act(self):
        return any(self._step.act() for _ in range(self._tries))

    def undo(self):
        return any(self._step.undo() for _ in range(self._tries))


class Saga:
    def __init__(self):
        self._steps = []
        self._stuck = []
        self._state = "new"
        self._failed_at = ""

    def add(self, step):
        if self._state != "new":
            return False
        self._steps.append(step)
        return True

    def run(self):
        if self._state != "new":
            return self._state
        for i, step in enumerate(self._steps):
            if not step.act():
                self._failed_at = step.name()
                self._take_back(self._steps[:i][::-1])
                return self._state
        self._state = "done"
        return self._state

    def cancel(self):
        if self._state != "done":
            return False
        self._take_back(self._steps[::-1])
        return True

    def retry(self):
        if self._state == "stuck":
            self._take_back(self._stuck)
        return len(self._stuck)

    def _take_back(self, steps):
        self._stuck = []
        for step in steps:
            if not step.undo():
                self._stuck = [step]
                break
        self._state = "stuck" if self._stuck else "undone"

    def state(self):
        return self._state

    def failed_at(self):
        return self._failed_at

    def stuck(self):
        return [step.name() for step in self._stuck]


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
