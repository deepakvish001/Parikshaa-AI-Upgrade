import heapq
import sys


def main():
    data = sys.stdin.read().split()
    wait = []
    done = []
    out = []
    token = 0
    i = 1
    for _ in range(int(data[0])):
        kind = data[i]
        i += 1
        if kind == "1":
            token += 1
            heapq.heappush(wait, (int(data[i]), token))
            i += 1
        elif kind == "2":
            if wait:
                done.append(heapq.heappop(wait))
                out.append(str(done[-1][1]))
            else:
                out.append("-1")
        elif done:
            back = done.pop()
            heapq.heappush(wait, back)
            out.append(str(back[1]))
        else:
            out.append("-1")
    print("\n".join(out))


main()
