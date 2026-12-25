import sys


def stamp_ring(m, p, K):
    # Return a list of at most K turns.
    return [i * m // K for i in range(K)]
    n = len(p)
    rounds = 0
    x = 20011
    while True:
        done = bytearray(m)
        turns = []
        for _ in range(rounds):
            x = x * 48271 % 2147483647
            t = x % m
            turns.append(t)  # viz: chance
            for tooth in p:
                done[(tooth + t) % m] = 1
        peg = done.find(0)
        while peg >= 0 and len(turns) < K:
            t = (peg - p[0]) % m
            turns.append(t)  # viz: repair
            for tooth in p:
                done[(tooth + t) % m] = 1
            peg = done.find(0, peg)
        if peg < 0:
            return turns


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    turns = stamp_ring(data[0], data[3:], data[2])
    print(len(turns))
    print(*turns)


import math

main()
