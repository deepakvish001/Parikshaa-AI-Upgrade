import sys


# Write the decorator count_calls(fn) here. ~ def count_calls(fn): ~     return fn
total = [0]


def count_calls(fn):
    class Wrapper:
        def __call__(self, *args):
            total[0] += 1
            return fn(*args)

        @property
        def calls(self):
            return total[0]

    return Wrapper()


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
