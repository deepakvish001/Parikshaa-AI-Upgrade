import sys


def main():
    data = sys.stdin.read().split()
    names = [data[0], data[2]]
    limit = [int(data[1]), 2]
    books = [0, 0]
    fine = [0, 0]
    for j in range(int(data[3])):
        t, m, x = map(int, data[4 + 3 * j: 7 + 3 * j])
        m -= 1
        ok = False
        if t == 1:
            if books[m] < limit[m] and fine[m] == 0:
                ok = True
                books[m] += 1
        elif t == 2:
            if books[m] > 0:
                ok = True
                books[m] -= 1
                fine[m] += 5 * max(0, x - 3)
        elif 1 <= x <= fine[m]:
            ok = True
            fine[m] -= x
        print(f"{'yes' if ok else 'no'} {names[m]} books={books[m]} fine={fine[m]}")


main()
