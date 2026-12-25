import sys


def show_help(fn):
    notes = fn.__annotations__
    params = ", ".join(f"{k}: {v.__name__}" for k, v in notes.items() if k != "return")
    back = notes["return"].__name__ if "return" in notes else "?"
    print(f"{fn.__name__}({params}) -> {back}")
    print((fn.__doc__ or "no help").strip().split("\n")[0])


def call(fn, words):
    notes = fn.__annotations__
    kinds = [v for k, v in notes.items() if k != "return"]
    if len(kinds) != len(words):
        print("bad signature")
        return
    result = fn(*[kind(word) for kind, word in zip(kinds, words)])
    if type(result) is not notes.get("return"):
        print("bad return type")
        return
    print(result)


# Write the four functions here, with annotations and docstrings.
def shoot_minutes(scene, takes, minutes):
    pass
def meal_packets(crew, extras):
    pass
def slate(scene, take):
    pass
def ran_late(hours, limit):
    pass


def main():
    table = {f.__name__: f for f in (shoot_minutes, meal_packets, slate, ran_late)}
    rows = sys.stdin.read().split("\n")
    for row in rows[1:int(rows[0]) + 1]:
        words = row.split()
        if words[0] == "help":
            show_help(table[words[1]])
        else:
            call(table[words[1]], words[2:])


main()
