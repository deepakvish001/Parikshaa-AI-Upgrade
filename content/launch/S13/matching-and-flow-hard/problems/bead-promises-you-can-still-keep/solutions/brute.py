import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m, n, q = data[:3]
    free = data[3:3 + m]
    pos = 3 + m
    window = []
    for i in range(n):
        window.append(range(data[pos] - 1, data[pos + 1]))
        pos += 2
    used = [[0] * m for _ in range(n)]

    def one_more(start):
        came = {}
        seen = {start}
        queue = [start]
        for model in queue:
            for shelf in window[model]:
                if shelf in came:
                    continue
                came[shelf] = model
                if free[shelf] > 0:
                    free[shelf] -= 1
                    while True:
                        owner = came[shelf]
                        used[owner][shelf] += 1
                        if owner == start:
                            return True
                        shelf = back[owner]
                        used[owner][shelf] -= 1
                for other in range(n):
                    if used[other][shelf] > 0 and other not in seen:
                        seen.add(other)
                        back[other] = shelf
                        queue.append(other)
        return False

    promise = {}
    for event in range(1, q + 1):
        if data[pos] == 1:
            model, x = data[pos + 1] - 1, data[pos + 2]
            pos += 3
            back = {}
            got = 0
            while got < x and one_more(model):
                got += 1
            promise[event] = (model, got)
            print(got)
        else:
            model, got = promise[data[pos + 1]]
            pos += 2
            for shelf in range(m):
                take = min(got, used[model][shelf])
                used[model][shelf] -= take
                free[shelf] += take
                got -= take


main()
