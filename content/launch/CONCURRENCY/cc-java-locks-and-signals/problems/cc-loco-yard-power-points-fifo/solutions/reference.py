import sys


def main():
    data = sys.stdin.read().split()
    k, q = int(data[0]), int(data[1])
    free, need, waiting, testing, at = k, {}, [], set(), 2
    for _ in range(q):
        op, x = data[at], int(data[at + 1])
        at += 2
        prefix = ""
        if op == "in":
            need[x] = int(data[at])
            at += 1
            waiting.append(x)
        else:
            testing.discard(x)
            free += need[x]
            if op == "trip":
                prefix = "fault caught, "
        while waiting and need[waiting[0]] <= free:
            y = waiting.pop(0)
            free -= need[y]
            testing.add(y)
        print(prefix + "testing: " + (" ".join(map(str, sorted(testing))) or "-"))


main()
