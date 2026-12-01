import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    notes = [int(x) for x in data[1:1 + n]]
    tens = 0  # 10-rupee notes in the box
    twenties = 0  # 20-rupee notes in the box (a 50 is never useful as change)
    for i in range(n):
        note = notes[i]
        if note == 10:
            tens += 1  # viz: ten
            continue
        if note == 20:
            ok = tens >= 1  # the change of 10 must be a 10 note
            if ok:
                tens -= 1
                twenties += 1  # viz: twenty
        else:
            # Change of 40 with the biggest notes first: 20 + 20, else 20 + 10 + 10, else 4 tens.
            use20 = min(2, twenties)
            need10 = (40 - 20 * use20) // 10
            ok = tens >= need10
            if ok:
                twenties -= use20
                tens -= need10  # viz: fifty
        if not ok:
            sys.stdout.write(f"{i + 1}\n")  # viz: stuck
            return
    sys.stdout.write("YES\n")


main()
