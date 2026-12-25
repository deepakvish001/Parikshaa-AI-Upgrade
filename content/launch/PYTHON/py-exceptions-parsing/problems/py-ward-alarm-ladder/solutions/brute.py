import sys


class WardError(Exception):
    pass


BedError = type("BedError", (WardError,), {})
BedFullError = type("BedFullError", (BedError,), {})
IsolationFullError = type("IsolationFullError", (BedFullError,), {})
BedDirtyError = type("BedDirtyError", (BedError,), {})
MedicineError = type("MedicineError", (WardError,), {})
StockOutError = type("StockOutError", (MedicineError,), {})
WORDS = {"IsolationFullError": "isolate", "BedFullError": "shift", "BedError": "desk", "StockOutError": "order",
         "MedicineError": "chemist", "WardError": "matron", "LookupError": "records"}


def triage(action):
    try:
        action()
    except Exception as e:
        for cls in type(e).__mro__:
            if cls.__name__ in WORDS:
                return WORDS[cls.__name__]
        raise
    return "ok"


made = {c.__name__: c for c in (WardError, BedError, BedFullError, IsolationFullError, BedDirtyError, MedicineError, StockOutError)}
every = dict(made)
for name, base in (("OxygenError", BedError), ("NightError", WardError), ("ColdChainError", StockOutError)):
    every[name] = type(name, (base,), {})
for cls in (KeyError, IndexError, ValueError, ZeroDivisionError, RuntimeError):
    every[cls.__name__] = cls
count = 0
for row in sys.stdin.read().split("\n")[1:]:
    part = row.split()
    if not part:
        continue
    if part[0] == "is":
        print("yes" if made[part[2]] in made[part[1]].__mro__ else "no")
        continue
    name = part[1]
    if name != "none" and WardError in every[name].__mro__:
        count += 1

    def action():
        if name != "none":
            raise every[name]()

    try:
        print(triage(action))
    except Exception:
        print("crash", name)
print("ward", count)
