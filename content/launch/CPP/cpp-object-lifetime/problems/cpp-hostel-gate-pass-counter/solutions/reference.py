import sys


def main():
    data = iter(sys.stdin.read().split())
    papers, made, out = [], 0, []
    for _ in range(int(next(data))):
        k = int(next(data))
        if k == 1:
            made += 1
            papers.append(made)
            out.append(f"{len(papers)} {made} {made}")
        else:
            i = int(next(data)) - 1
            if k == 2:
                papers.append(papers[i])
                out.append(f"{len(papers)} {made} {papers[-1]}")
            else:
                papers.pop(i)
                out.append(f"{len(papers)} {made}")
    print("\n".join(out))


main()
