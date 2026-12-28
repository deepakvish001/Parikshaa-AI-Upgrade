import sys


def main():
    words = iter(sys.stdin.read().split())
    for _ in range(int(next(words))):
        k, n, s = (int(next(words)) for _ in range(3))
        places, start = [], 0
        for _ in range(k):
            size = int(next(words))
            places.append(list(range(start, start + size)))
            start += size
        sheds = [[float(next(words)) for _ in range(n)] for _ in range(k)]
        carried = [0] * k
        in_hand = list(range(k))
        for done in range(s):
            parcels = []
            for i in range(k):
                parcel = [(p, sheds[i][p]) for p in places[in_hand[i]]]
                carried[i] += len(parcel)
                parcels.append((in_hand[i], parcel))
            for i in range(k):
                piece, parcel = parcels[i - 1]
                for p, value in parcel:
                    if done < k - 1:
                        sheds[i][p] += value
                    else:
                        sheds[i][p] = value
                in_hand[i] = piece
        for buffer in sheds:
            print(" ".join("%.6f" % v for v in buffer))
        print(" ".join(map(str, carried)))


main()
