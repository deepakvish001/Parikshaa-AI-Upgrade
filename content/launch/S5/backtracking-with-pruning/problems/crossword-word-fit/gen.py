# Args: seed rows cols k [mode] [alpha]. Prints one puzzle: the empty grid and k words.
# Modes: vocab (default): words from a list of everyday words, placed so that they cross;
#        letters: made-up words over the first `alpha` letters of A..Z (few letters, many clashes);
#        samelen: like letters, but every word has the same length `alpha` (many words fit every slot);
#        short: made-up words of 2 or 3 letters (slots of exactly 2 cells must be found).
# A grid is built by placing words one by one. A new word must cross a letter already placed
# (except the first) and must not touch any other word side by side, so the slots of the
# grid are exactly the placed words. The puzzle is kept only if it has exactly one way to fill it;
# otherwise a new grid is drawn.
import random
import sys

args = sys.stdin.readline().split()
seed, R, C, K = map(int, args[:4])
mode = args[4] if len(args) > 4 else "vocab"
alpha = int(args[5]) if len(args) > 5 else 3
rng = random.Random(seed)

VOCAB = """CHAI DOSA IDLI VADA PAAN LASSI KULFI BARFI JALEBI LADDOO SAMOSA PAKORA HALWA KHEER
RASGULLA ROTI NAAN PURI DAL RICE CURD GHEE TEA MILK MANGO GUAVA BANANA LEMON MELA DIYA HOLI DIWALI
RANGOLI KITE BAT BALL PAD STUMP WICKET OVER RUN SIX FOUR TOSS TRAIN RAIL BUS AUTO CYCLE TICKET
PLATFORM SCHOOL HOSTEL MESS EXAM CHALK DESK BENCH SLATE BOOK INK PEN TIFFIN BELL GATE ROOF FAN
LAMP DRUM FLUTE SONG DANCE GAME PRIZE CUP TEAM COACH CAPTAIN UMPIRE BOWLER ODI TEST NET PITCH
RIVER GHAT BOAT TEMPLE MARKET SHOP SWEET SUGAR SALT SPICE CHILLI GINGER ONION POTATO TOMATO""".split()
VOCAB = sorted(set(w for w in VOCAB if 2 <= len(w) <= min(8, max(R, C))))


def count_solutions(grid, words, limit=2):
    rows, cols = len(grid), len(grid[0])
    g = [list(row) for row in grid]
    slots = []
    for dr, dc in ((0, 1), (1, 0)):
        for r in range(rows):
            for c in range(cols):
                if g[r][c] != '-':
                    continue
                pr, pc = r - dr, c - dc
                if 0 <= pr < rows and 0 <= pc < cols and g[pr][pc] == '-':
                    continue
                n = 0
                while r + dr * n < rows and c + dc * n < cols and g[r + dr * n][c + dc * n] == '-':
                    n += 1
                if n >= 2:
                    slots.append((r, c, dr, dc, n))
    if len(slots) != len(words):
        return 0
    slots.sort(key=lambda s: -s[4])
    used = [False] * len(words)
    total = [0]

    def go(i):
        if total[0] >= limit:
            return
        if i == len(slots):
            total[0] += 1
            return
        r, c, dr, dc, n = slots[i]
        for w, word in enumerate(words):
            if used[w] or len(word) != n:
                continue
            if any(g[r + dr * j][c + dc * j] not in ('-', word[j]) for j in range(n)):
                continue
            wrote = []
            for j in range(n):
                if g[r + dr * j][c + dc * j] == '-':
                    g[r + dr * j][c + dc * j] = word[j]
                    wrote.append((r + dr * j, c + dc * j))
            used[w] = True
            go(i + 1)
            used[w] = False
            for a, b in wrote:
                g[a][b] = '-'

    go(0)
    return total[0]


def letters_word(n, pattern):
    # A made-up word of length n that matches the fixed letters in pattern (None = free).
    letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[:alpha]
    return "".join(p if p else rng.choice(letters) for p in pattern)


def try_place(L, H, V, word_or_none, length, r, c, dr, dc):
    # Returns the word placed (str) or None if the place breaks a rule.
    if r + dr * (length - 1) >= R or c + dc * (length - 1) >= C:
        return None
    br, bc = r - dr, c - dc
    ar, ac = r + dr * length, c + dc * length
    if 0 <= br < R and 0 <= bc < C and L[br][bc]:
        return None
    if 0 <= ar < R and 0 <= ac < C and L[ar][ac]:
        return None
    same = H if dc == 1 else V
    pattern = []
    crosses = 0
    for j in range(length):
        rr, cc = r + dr * j, c + dc * j
        if L[rr][cc]:
            if same[rr][cc]:
                return None
            pattern.append(L[rr][cc])
            crosses += 1
        else:
            for sr, sc in ((rr + dc, cc + dr), (rr - dc, cc - dr)):
                if 0 <= sr < R and 0 <= sc < C and L[sr][sc]:
                    return None
            pattern.append(None)
    if crosses == length:
        return None
    if word_or_none is None:
        word = letters_word(length, pattern)
    else:
        word = word_or_none
        if any(p and p != ch for p, ch in zip(pattern, word)):
            return None
    return word, crosses


def build():
    L = [[None] * C for _ in range(R)]
    H = [[False] * C for _ in range(R)]
    V = [[False] * C for _ in range(R)]
    placed = []
    for _ in range(4000):
        if len(placed) == K:
            break
        dr, dc = rng.choice(((0, 1), (1, 0)))
        if mode == "vocab":
            word = rng.choice(VOCAB)
            length = len(word)
        else:
            word = None
            if mode == "short":
                length = rng.randint(2, 3)
            else:
                length = alpha if mode == "samelen" else rng.randint(2, max(2, min(6, max(R, C))))
            if mode == "samelen":
                length = alpha
        if length > (C if dc else R):
            continue
        r = rng.randrange(R - dr * (length - 1))
        c = rng.randrange(C - dc * (length - 1))
        res = try_place(L, H, V, word, length, r, c, dr, dc)
        if res is None:
            continue
        word, crosses = res
        if placed and crosses == 0:
            continue
        if word in [p[0] for p in placed]:
            continue
        same = H if dc == 1 else V
        for j in range(length):
            L[r + dr * j][c + dc * j] = word[j]
            same[r + dr * j][c + dc * j] = True
        placed.append((word, r, c, dr, dc))
    if len(placed) != K:
        return None
    grid = ["".join('-' if L[r][c] else '+' for c in range(C)) for r in range(R)]
    words = [p[0] for p in placed]
    rng.shuffle(words)
    if count_solutions(grid, words) != 1:
        return None
    return grid, words


while True:
    res = build()
    if res:
        break
grid, words = res
print(R, C)
for row in grid:
    print(row)
print(len(words))
print(" ".join(words))
