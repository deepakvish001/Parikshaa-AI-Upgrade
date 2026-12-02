import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, c = int(data[0]), int(data[1])
    # freq[t] = how many batches of type t are ordered
    freq = {}
    for t in map(int, data[2:2 + n]):
        freq[t] = freq.get(t, 0) + 1   # viz: count
    top = max(freq.values())   # the most batches of any 1 type
    ties = sum(1 for f in freq.values() if f == top)   # how many types have that many
    # top - 1 full rounds of c + 1 minutes, then 1 last minute for each type with top batches
    frame = (top - 1) * (c + 1) + ties   # viz: frame
    ans = max(n, frame)   # viz: answer
    print(ans)


main()
