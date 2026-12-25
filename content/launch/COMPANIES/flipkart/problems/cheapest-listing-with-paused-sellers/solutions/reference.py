import sys
import heapq


def run_store(q, kind, a, b):
    # Return the answer lines of the BUY commands, in order.
    seller = [0]
    price = [0]
    sold = [False]
    own = {}
    paused = set()
    common = []
    out = []

    def offer(s):
        h = own.get(s)
        while h and (sold[h[0][1]] or price[h[0][1]] != h[0][0]):
            heapq.heappop(h)
        if h and s not in paused:
            heapq.heappush(common, (h[0][0], h[0][1], s))

    for i in range(q):
        word = kind[i]  # viz: cmd
        if word == "ADD":
            x = len(seller)
            seller.append(a[i])
            price.append(b[i])
            sold.append(False)
            heapq.heappush(own.setdefault(a[i], []), (b[i], x))
            offer(a[i])
        elif word == "PRICE":
            x = a[i]
            if not sold[x]:
                price[x] = b[i]
                heapq.heappush(own[seller[x]], (b[i], x))
                offer(seller[x])
        elif word == "PAUSE":
            paused.add(a[i])
        elif word == "RESUME":
            paused.discard(a[i])
            offer(a[i])
        else:
            found = "-1"
            while common:
                p, x, s = common[0]
                if not sold[x] and price[x] == p and s not in paused and own[s] and own[s][0] == (p, x):
                    heapq.heappop(common)
                    sold[x] = True
                    found = str(x) + " " + str(p)
                    offer(s)
                    break
                heapq.heappop(common)
            out.append(found)
    return out


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    kind, a, b = [], [], []
    for i in range(1, q + 1):
        w = data[i].split()
        kind.append(w[0])
        a.append(int(w[1]) if len(w) > 1 else 0)
        b.append(int(w[2]) if len(w) > 2 else 0)
    print("\n".join(run_store(q, kind, a, b)))


main()
