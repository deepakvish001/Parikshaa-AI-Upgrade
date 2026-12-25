import sys


def main():
    words = iter(sys.stdin.read().split())
    line = {}
    last = 0

    def join(kind, k):
        nonlocal last
        last += 1
        line[last] = [kind, k, k, False]
        return last

    for _ in range(int(next(words))):
        cmd = next(words)
        if cmd == "in":
            kind = next(words)
            k = int(next(words)) if kind in ("temp", "relay") else 0
            print(join(kind, k))
        elif cmd == "out":
            print("no" if line.pop(int(next(words)), None) is None else "gone")
        else:
            count = code = 0
            for number in list(line):
                m = line[number]
                if m[0] == "nap":
                    asleep = m[3]
                    m[3] = not asleep
                    if asleep:
                        continue
                count += 1
                code = (code * 31 + number) % 1000000007
                if m[0] in ("temp", "relay"):
                    m[2] -= 1
                    if m[2] == 0:
                        del line[number]
                        if m[0] == "relay":
                            join("relay", m[1])
            print(count, code)


main()
