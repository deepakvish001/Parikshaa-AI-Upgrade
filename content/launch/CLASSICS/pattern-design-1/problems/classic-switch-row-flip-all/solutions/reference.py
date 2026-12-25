import sys


lights = []
flipped = 0
total = 0


def setup(n):
    # A row of n lights, all off.
    global flipped, total
    lights[:] = [0] * n
    flipped = total = 0


def on(i):
    # Switch light i (from 1) on.
    global total
    if lights[i - 1] == flipped:
        lights[i - 1] = 1 - flipped
        total += 1  # viz: on


def off(i):
    # Switch light i (from 1) off.
    global total
    if lights[i - 1] != flipped:
        lights[i - 1] = flipped
        total -= 1  # viz: off


def flip():
    # Every light changes its state.
    global flipped, total
    flipped = 1 - flipped
    total = len(lights) - total  # viz: flip


def all():
    # 1 if every light is on, else 0.
    return 1 if total == len(lights) else 0


def any():
    # 1 if some light is on, else 0.
    return 1 if total > 0 else 0


def count():
    # The number of lights that are on.
    return total  # viz: ask


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    setup(n)
    i = 2
    out = []
    ask = {"all": all, "any": any, "count": count}
    for _ in range(q):
        op = data[i]
        i += 1
        if op == "on" or op == "off":
            (on if op == "on" else off)(int(data[i]))
            i += 1
        elif op == "flip":
            flip()
        else:
            out.append(ask[op]())
    print("\n".join(map(str, out)))


main()
