import sys


def main():
    a, b, c = sys.stdin.read().split()
    i = j = wrong = 0
    for page in c:
        if i < len(a) and a[i] == page:
            i += 1
        elif j < len(b) and b[j] == page:
            j += 1
        else:
            wrong += 1
            if i < len(a):
                i += 1
            else:
                j += 1
    print(wrong)


main()
