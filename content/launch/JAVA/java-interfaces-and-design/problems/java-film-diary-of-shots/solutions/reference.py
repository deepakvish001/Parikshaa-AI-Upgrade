import sys


def main():
    words = iter(sys.stdin.read().split())
    q = int(next(words))
    shots = []
    sums = {"talk": 0, "fight": 0, "song": 0, "retake": 0, "all": 0}
    for _ in range(q):
        cmd = next(words)
        if cmd == "total":
            print(sums[next(words)])
            continue
        if cmd == "talk":
            cost = 375 * int(next(words))
        elif cmd == "fight":
            cost = 150 * int(next(words)) * int(next(words)) + 2000
        elif cmd == "song":
            cost = 900 * int(next(words))
            cost += 5000 * int(next(words))
        else:
            j = int(next(words))
            if j > len(shots) or shots[j - 1][0] == "retake":
                print("no")
                continue
            cost = -(-shots[j - 1][1] // 2)
        shots.append((cmd, cost))
        sums[cmd] += cost
        sums["all"] += cost
        print(cost)


main()
