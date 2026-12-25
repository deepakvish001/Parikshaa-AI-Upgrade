import sys


class WardError(Exception):
    pass


class BedError(WardError):
    pass


class BedFullError(BedError):
    pass


class IsolationFullError(BedFullError):
    pass


class BedDirtyError(BedError):
    pass


class MedicineError(WardError):
    pass


class StockOutError(MedicineError):
    pass


def triage(action):
    try:
        action()
    except IsolationFullError:
        return "isolate"
    except BedFullError:
        return "shift"
    except BedError:
        return "desk"
    except StockOutError:
        return "order"
    except MedicineError:
        return "chemist"
    except WardError:
        return "matron"
    except LookupError:
        return "records"
    except Exception:
        return "matron"
    return "ok"


class OxygenError(BedError):
    pass


class NightError(WardError):
    pass


class ColdChainError(StockOutError):
    pass


def main():
    mine = [WardError, BedError, BedFullError, IsolationFullError, BedDirtyError, MedicineError, StockOutError]
    classes = {c.__name__: c for c in mine}
    errors = dict(classes)
    for c in (OxygenError, NightError, ColdChainError, KeyError, IndexError, ValueError, ZeroDivisionError, RuntimeError):
        errors[c.__name__] = c
    rows = sys.stdin.read().split("\n")
    ward = 0
    for row in rows[1:int(rows[0]) + 1]:
        part = row.split()
        if part[0] == "is":
            print("yes" if issubclass(classes[part[1]], classes[part[2]]) else "no")
            continue
        name = part[1]
        raised = []

        def action():
            if name != "none":
                raised.append(errors[name]())
                raise raised[0]

        try:
            print(triage(action))
        except Exception:
            print("crash", name)
        if raised and isinstance(raised[0], WardError):
            ward += 1
    print("ward", ward)


main()
