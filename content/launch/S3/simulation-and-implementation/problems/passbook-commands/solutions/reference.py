import sys

FREE = 3       # the first 3 successful withdrawals are free
FEE = 1500     # after that, each successful withdrawal costs 1500 paise
out = []


def rupees(p):
    # 1234505 paise -> "12345.05": whole rupees, a dot, always 2 digits of paise.
    return f"{p // 100}.{p % 100:02d}"


def main():
    lines = sys.stdin.buffer.read().decode().split("\n")
    q = int(lines[0])
    bal = 0          # everything is kept in whole paise, as integers
    done = 0         # successful withdrawals so far
    fees = 0
    earned = 0
    for i in range(1, q + 1):
        parts = lines[i].split()
        cmd = parts[0]
        if cmd == "DEPOSIT":
            bal += int(parts[1])
            out.append(rupees(bal))                                            # viz: deposit
        elif cmd == "WITHDRAW":
            x = int(parts[1])
            fee = 0 if done < FREE else FEE
            if bal >= x + fee:
                bal -= x + fee
                done += 1
                fees += fee
                out.append(rupees(bal))                                        # viz: withdraw
            else:
                out.append("REJECTED")                                         # viz: rejected
        elif cmd == "INTEREST":
            r = int(parts[1])
            add = bal * r // 10000       # rounded down to a whole paisa, exact
            bal += add
            earned += add
            out.append(rupees(add))                                            # viz: interest
        else:
            out.append(f"{rupees(bal)} {rupees(earned)} {rupees(fees)}")       # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
