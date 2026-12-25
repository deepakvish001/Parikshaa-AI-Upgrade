import sys


def no(reason):
    print(reason)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
n, k, least = data[:3]
weight = data[3:]
want = int(open(sys.argv[2]).read().split()[0])
words = open(sys.argv[3]).read().split()
if not words:
    no("the output is empty")
for word in words:
    digits = word[1:] if word.startswith("-") else word
    if not (digits.isascii() and digits.isdigit() and len(digits) <= 18):
        no("the output has a word that is not an integer of at most 18 digits")
said, *sizes = map(int, words)
if want == -1:
    if said != -1 or sizes:
        no("the carts cannot be loaded, so the output must be only -1")
    sys.exit(0)
if said == -1:
    no("the output says -1, but the carts can be loaded")
if len(sizes) != k:
    no(f"expected {k} numbers of sacks, got {len(sizes)}")
if min(sizes) < least:
    no(f"a cart has fewer than {least} sacks")
if sum(sizes) != n:
    no(f"the carts have {sum(sizes)} sacks in all, not {n}")
wear, at = 0, 0
for size in sizes:
    wear += sum(weight[at:at + size]) ** 2
    at += size
if wear != said:
    no(f"the loading has the wear {wear}, not the printed {said}")
if wear > want:
    no(f"the wear {wear} is not the least, {want}")
if wear < want:
    no(f"the wear {wear} is better than the reference's {want}: the reference is wrong")
