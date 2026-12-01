import sys
from decimal import Decimal, ROUND_FLOOR, getcontext

# Plainly correct by a different route: money is kept in rupees as exact
# Decimal numbers (50 digits of precision, far more than needed), and the
# interest is cut down to whole paise with ROUND_FLOOR.
getcontext().prec = 50
PAISA = Decimal("0.01")
lines = sys.stdin.read().split("\n")
q = int(lines[0])
balance = Decimal(0)
interest_total = Decimal(0)
fee_total = Decimal(0)
successful = 0
result = []
for i in range(1, q + 1):
    words = lines[i].split()
    if words[0] == "DEPOSIT":
        balance = balance + Decimal(words[1]) / 100
        result.append(str(balance.quantize(PAISA)))
    elif words[0] == "WITHDRAW":
        amount = Decimal(words[1]) / 100
        fee = Decimal(0) if successful < 3 else Decimal("15.00")
        if balance - amount - fee >= 0:
            balance = balance - amount - fee
            fee_total = fee_total + fee
            successful = successful + 1
            result.append(str(balance.quantize(PAISA)))
        else:
            result.append("REJECTED")
    elif words[0] == "INTEREST":
        rate = Decimal(words[1]) / 10000
        gain = (balance * rate).quantize(PAISA, rounding=ROUND_FLOOR)
        balance = balance + gain
        interest_total = interest_total + gain
        result.append(str(gain.quantize(PAISA)))
    else:
        result.append(" ".join(str(v.quantize(PAISA)) for v in (balance, interest_total, fee_total)))
print("\n".join(result))
