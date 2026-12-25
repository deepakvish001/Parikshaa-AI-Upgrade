import sys


# Write the decorator count_calls(fn) here. ~ def count_calls(fn): ~     return fn
def count_calls(fn):
    seen = set()

    def wrapper(*args):
        seen.add(args)
        wrapper.calls = len(seen)
        return fn(*args)

    wrapper.calls = 0
    return wrapper


@count_calls
def plate(roll):
    return f"plate for roll {roll}"


@count_calls
def curry(roll, spoons):
    if spoons == 0:
        raise ValueError("empty order")
    return f"curry {spoons} for roll {roll}"


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(1, int(rows[0]) + 1):
        part = rows[i].split()
        if part[0] == "P":
            print(plate(int(part[1])))
        elif part[0] == "C":
            try:
                print(curry(int(part[1]), int(part[2])))
            except ValueError:
                print("no curry")
        else:
            print(plate.calls, curry.calls)
    print(plate.calls, curry.calls)


main()
