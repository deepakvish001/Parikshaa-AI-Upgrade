import sys


def change_letter(code, p, c):
    n = len(code)
    if p < -n or p >= n:
        return code
    if p < 0:
        p += n
    return code[:p] + c + code[p + 1:]


def main():
    data = sys.stdin.read().split()
    versions = [data[0]]
    for i in range(int(data[1])):
        v, p, c = data[2 + 3 * i: 5 + 3 * i]
        versions.append(change_letter(versions[int(v)], int(p), c))
        print(versions[-1])
    print(versions[0])


main()
