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
        pass  # TODO

    def set_centre(self, who, centre):
        return Result.WRONG_STATE

    def submit(self, who):
        return Result.WRONG_STATE

    def correct(self, who, centre):
        return Result.WRONG_STATE

    def lock(self, who):
        return Result.WRONG_STATE

    def unlock(self, who):
        return Result.WRONG_STATE

    def state(self):
        return State.DRAFT

    def centre(self):
        return ""

    def history(self):
        return []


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
