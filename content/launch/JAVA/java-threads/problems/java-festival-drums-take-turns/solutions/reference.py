def main():
    q = int(input())
    for _ in range(q):
        a, b, x, y = map(int, input().split())
        out = []
        while x or y:
            k = min(a, x)
            out.append("D" * k)
            x -= k
            k = min(b, y)
            out.append("T" * k)
            y -= k
        print("".join(out))


main()
