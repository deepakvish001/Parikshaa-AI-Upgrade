import sys

# Bug: lets people board BEFORE the others get off. Seats that are about to be freed
# count as taken: at stop 2 of sample 1 the bus holds 7, so only 3 of the 6 board
# (3 wait) although 2 people get off there and 5 seats are free.
def main():
    data = sys.stdin.buffer.read().split()
    n, cap = int(data[0]), int(data[1])
    load = peak = 0
    waits = []
    for i in range(n):
        d, u = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        board = min(u, cap - load)
        load += board
        peak = max(peak, load)
        load -= d
        waits.append(u - board)
    print(" ".join(map(str, waits)))
    print(peak)


main()
