import sys


def cleaning_starts(T, lines, questions):
    # lines[i] has the minutes of line i + 1; a question is (a, b, c, w, v). Return the list of answers.
    def bit_row(minutes):
        row = bytearray((T >> 3) + 1)
        for t in minutes:
            row[t >> 3] |= 1 << (t & 7)
        return int.from_bytes(row, "little")

    ready = {i: bit_row(minutes) for i, minutes in enumerate(lines, 1) if len(minutes) > 60}
    answers = []
    for a, b, c, w, v in questions:
        good = ready[c] if c in ready else bit_row(lines[c - 1])
        for line, wait in ((b, v), (a, w)):
            wide = 1
            while wide <= wait:
                step = min(wide, wait + 1 - wide)
                good |= good >> step  # viz: widen
                wide += step
            good &= ready[line] if line in ready else bit_row(lines[line - 1])
        answers.append(good.bit_count())
    return answers


def main():
    rows = sys.stdin.buffer.read().split(b"\n")
    k, T, q = map(int, rows[0].split())
    lines = [list(map(int, row.split()))[1:] for row in rows[1:k + 1]]
    questions = [tuple(map(int, row.split())) for row in rows[k + 1:k + 1 + q]]
    print("\n".join(map(str, cleaning_starts(T, lines, questions))))


main()
