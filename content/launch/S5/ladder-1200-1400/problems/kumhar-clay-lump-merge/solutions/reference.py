import sys


def knead_all(w):
    # The row left of the current lump never has two equal neighbours, so the leftmost equal pair is
    # always "the newest lump and the one just before it". A stack keeps that left part.
    st = []
    for x in w:
        st.append(x)  # viz: push
        while len(st) >= 2 and st[-1] == st[-2]:
            top = st.pop()
            st[-1] = top * 2  # viz: knead
    return st


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    w = [int(v) for v in data[1:1 + n]]
    res = knead_all(w)
    print(len(res))
    print(" ".join(map(str, res)))


main()
