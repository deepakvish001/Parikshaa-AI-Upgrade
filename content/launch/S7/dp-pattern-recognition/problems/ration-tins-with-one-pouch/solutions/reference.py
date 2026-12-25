import sys


def best_food(cap, w, p, c, q):
    best = [0] * (cap + 1)
    for i in range(len(w)):
        step, value, stock, pouch = w[i], p[i], c[i], q[i]
        room = cap - pouch
        new = best[:]
        for r in range(min(step, room + 1)):
            queue = []
            head = 0
            j = 0
            for y in range(r, room + 1, step):
                while head < len(queue) and queue[head][0] < j - stock:
                    head += 1
                if head < len(queue):
                    found = queue[head][1] + j * value
                    if found > new[y + pouch]:
                        new[y + pouch] = found
                key = best[y] - j * value
                while len(queue) > head and queue[-1][1] <= key:
                    queue.pop()
                queue.append((j, key))  # viz: cell
                j += 1
        best = new
    return best[cap]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap = data[0], data[1]
    end = 4 * n + 2
    print(best_food(cap, data[2:end:4], data[3:end:4], data[4:end:4], data[5:end:4]))


main()
