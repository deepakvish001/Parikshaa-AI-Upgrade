# Args: seed q mode. Prints one test: "q", then q commands.
# The generator runs the passbook itself, so it can aim withdrawals at the
# balance and keep the balance at most 10^15 paise.
# Modes:
#   small  - amounts up to 5000 paise, rates up to 1000: rejections and fees are common
#   random - amounts up to 10^9 paise, every command type
#   big    - deposits close to 10^9 and high rates: the balance passes 2^31 quickly
#   fee    - many withdrawals of exactly balance - fee + small offsets around the fee rule
#   exact  - the balance is made a multiple of 10000 before each INTEREST, so the
#            interest is a whole number of paise: a double often lands just below it
#   zero   - an empty or nearly empty passbook: interest 0.00, rejections, tiny amounts
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
CAP = 10**15
bal = 0
done = 0
earned = 0
cmds = []


def deposit(x):
    global bal
    x = max(1, min(x, 10**9, CAP - bal))
    if x < 1 or bal + x > CAP:
        cmds.append("PRINT")
        return
    bal += x
    cmds.append(f"DEPOSIT {x}")


def withdraw(x):
    global bal, done
    x = max(1, min(x, 10**9))
    fee = 0 if done < 3 else 1500
    if bal >= x + fee:
        bal -= x + fee
        done += 1
    cmds.append(f"WITHDRAW {x}")


def interest(r):
    global bal, earned
    add = bal * r // 10000
    if bal + add > CAP or earned + add > CAP:
        cmds.append("PRINT")
        return
    bal += add
    earned += add
    cmds.append(f"INTEREST {r}")


while len(cmds) < q:
    t = rng.random()
    fee = 0 if done < 3 else 1500
    if mode == "small":
        if t < 0.3:
            deposit(rng.randint(1, 5000))
        elif t < 0.65:
            withdraw(rng.choice([rng.randint(1, 5000), max(1, bal - fee + rng.randint(-3, 3))]))
        elif t < 0.85:
            interest(rng.randint(1, 1000))
        else:
            cmds.append("PRINT")
    elif mode == "big":
        if t < 0.5:
            deposit(rng.randint(10**9 - 1000, 10**9))
        elif t < 0.6:
            withdraw(rng.randint(1, 10**9))
        elif t < 0.9:
            interest(rng.randint(900, 1000))
        else:
            cmds.append("PRINT")
    elif mode == "fee":
        if t < 0.3:
            deposit(rng.randint(1, 20000))
        elif t < 0.9:
            withdraw(max(1, bal - fee + rng.choice([-1500, -1, 0, 1, 1499, 1500, 1501])))
        else:
            cmds.append("PRINT")
    elif mode == "exact":
        if (bal == 0 or bal % 10000 != 0) and len(cmds) + 2 <= q:
            deposit(10000 - bal % 10000 + 10000 * rng.randint(0, 1000))
        if len(cmds) < q:
            if bal % 10000 == 0 and t < 0.7:
                interest(rng.randint(1, 1000))
            elif t < 0.85:
                withdraw(10000 * rng.randint(1, 50))
            else:
                cmds.append("PRINT")
    elif mode == "zero":
        if t < 0.2:
            deposit(rng.randint(1, 120))
        elif t < 0.5:
            withdraw(rng.randint(1, 100))
        elif t < 0.8:
            interest(rng.randint(1, 1000))
        else:
            cmds.append("PRINT")
    else:
        if t < 0.35:
            deposit(rng.randint(1, 10**9))
        elif t < 0.65:
            withdraw(rng.choice([rng.randint(1, 10**9), max(1, bal - fee + rng.randint(-2, 2))]))
        elif t < 0.85:
            interest(rng.randint(1, 1000))
        else:
            cmds.append("PRINT")
print(len(cmds))
print("\n".join(cmds))
