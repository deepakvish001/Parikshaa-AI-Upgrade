import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, size, keep, epochs, step = (int(v) for v in data[at:at + 5])
        at += 5
        done, means, place, per = 0, [], None, 0
        for epoch in range(1, epochs + 1):
            pile, total, used, batch = n, 0.0, 0, 0
            while pile >= size or (pile > 0 and keep):
                take = min(pile, size)
                pile -= take
                batch += 1
                done += 1
                total += take * float(data[at])
                at += 1
                used += take
                if done == step:
                    place = (epoch, batch)
            means.append(total / used)
            per = batch
        print(per, place[0], place[1])
        print(" ".join("%.6f" % v for v in means))


main()
