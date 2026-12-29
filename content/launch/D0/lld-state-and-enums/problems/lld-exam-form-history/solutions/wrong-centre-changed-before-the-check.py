from enum import Enum
from typing import NamedTuple


class State(Enum):
    DRAFT = 0
    SUBMITTED = 1
    CORRECTED = 2
    LOCKED = 3


class Result(Enum):
    OK = 0
    WRONG_STATE = 1
    WRONG_PERSON = 2
    NO_CENTRE = 3


class Move(NamedTuple):
    who: str
    before: State
    after: State


class ExamForm:
    def __init__(self, student):
        self._student = student
        self._centre = ""
        self._state = State.DRAFT
        self._history = []

    def set_centre(self, who, centre):
        if self._state is not State.DRAFT:
            return Result.WRONG_STATE
        if who != self._student:
            return Result.WRONG_PERSON
        self._centre = centre
        return Result.OK

    def submit(self, who):
        if self._state is not State.DRAFT:
            return Result.WRONG_STATE
        if who != self._student:
            return Result.WRONG_PERSON
        if not self._centre:
            return Result.NO_CENTRE
        return self._move(who, State.SUBMITTED)

    def correct(self, who, centre):
        if self._centre:
            self._centre = centre
        if self._state is not State.SUBMITTED:
            return Result.WRONG_STATE
        if who != self._student:
            return Result.WRONG_PERSON
        self._centre = centre
        return self._move(who, State.CORRECTED)

    def lock(self, who):
        if self._state not in (State.SUBMITTED, State.CORRECTED):
            return Result.WRONG_STATE
        if who == self._student:
            return Result.WRONG_PERSON
        return self._move(who, State.LOCKED)

    def unlock(self, who):
        if self._state is not State.LOCKED:
            return Result.WRONG_STATE
        locked = self._history[-1]
        if who != locked.who:
            return Result.WRONG_PERSON
        return self._move(who, locked.before)

    def state(self):
        return self._state

    def centre(self):
        return self._centre

    def history(self):
        return list(self._history)

    def _move(self, who, after):
        self._history.append(Move(who, self._state, after))
        self._state = after
        return Result.OK


# ---- The program around your class. ----
def main():
    forms = {}
    for _ in range(int(input())):
        command, name, *a = input().split()
        if command == "form":
            forms[name] = ExamForm(a[0])
            continue
        form = forms[name]
        if command == "state":
            print(form.state().name, form.centre() or "-")
        elif command == "history":
            got = form.history()
            print(" ".join(f"{m.who}:{m.before.name}>{m.after.name}" for m in got) or "-")
            got.clear()
        elif command == "centre":
            print(form.set_centre(a[0], a[1]).name)
        elif command == "correct":
            print(form.correct(a[0], a[1]).name)
        else:
            call = {"submit": form.submit, "lock": form.lock, "unlock": form.unlock}[command]
            print(call(a[0]).name)


main()
