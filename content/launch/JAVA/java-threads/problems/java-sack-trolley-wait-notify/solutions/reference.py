from collections import deque


def main():
    c, q = map(int, input().split())
    queue = deque()
    porters, weight, loaders = 0, 0, 0
    for _ in range(q):
        p = input().split()
        m = int(p[1])
        put = 0
        got = []
        if p[0] == "P":
            weight = int(p[2])
            for _ in range(m):
                if loaders:
                    loaders -= 1
                    put += 1
                    got.append(weight)
                elif len(queue) < c:
                    queue.append(weight)
                    put += 1
                else:
                    porters += 1
        else:
            for _ in range(m):
                if queue:
                    got.append(queue.popleft())
                    if porters:
                        porters -= 1
                        queue.append(weight)
                        put += 1
                else:
                    loaders += 1
        line = f"put {put} took {len(got)} waiting {porters + loaders}"
        if got:
            line += " : " + " ".join(map(str, sorted(got)))
        print(line)


main()
