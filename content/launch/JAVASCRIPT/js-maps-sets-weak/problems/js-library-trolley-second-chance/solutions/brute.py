import sys

def main():
    lines = sys.stdin.read().split("\n")
    limit, q = map(int, lines[0].split())
    books = []
    for line in lines[1:q + 1]:
        w = line.split()
        code = int(w[1])
        hit = [b for b in books if b[0] == code]
        if w[0] == "put":
            width = int(w[2])
            fallen = []
            if width <= limit:
                star = False
                if hit:
                    star = hit[0][2]
                    books.remove(hit[0])
                while sum(b[1] for b in books) + width > limit:
                    b = books.pop(0)
                    if b[2]:
                        books.append([b[0], b[1], False])
                    else:
                        fallen.append(b[0])
                books.append([code, width, star])
            print(" ".join(map(str, fallen)) if fallen else "none")
        elif w[0] == "read":
            if hit:
                books.remove(hit[0])
                books.append(hit[0])
                print(hit[0][1])
            else:
                print(-1)
        else:
            if hit:
                hit[0][2] = True
            print("yes" if hit else "no")
    print(" ".join(str(b[0]) for b in books) if books else "none")

main()
