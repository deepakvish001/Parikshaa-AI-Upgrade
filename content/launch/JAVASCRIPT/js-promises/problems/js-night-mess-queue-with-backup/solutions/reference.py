import sys


def main():
    words = sys.stdin.read().split()
    q = int(words[0])
    calls, served = [], []
    stopped = None
    for i in range(q):
        roll, a, p, b, r = words[1 + 5 * i: 6 + 5 * i]
        calls.append("C" + roll)
        if a == "ok":
            served.append(f"{roll} counter {p}")
            continue
        if a != "empty":
            stopped = a
            break
        calls.append("T" + roll)
        if b == "ok":
            served.append(f"{roll} tiffin {r}")
        elif b == "empty":
            served.append(f"{roll} none 0")
        else:
            stopped = b
            break
    print(" ".join(["calls"] + calls))
    if stopped is not None:
        print("stopped " + stopped)
    elif served:
        print("\n".join(served))


main()
