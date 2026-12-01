import sys

# Brute force: one separate pass over the password for each rule, with Python's any().
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    p = data[1 + k]
    rules = [
        ("SHORT", len(p) >= 8),
        ("NO_UPPER", any(c.isupper() for c in p)),
        ("NO_LOWER", any(c.islower() for c in p)),
        ("NO_DIGIT", any(c.isdigit() for c in p)),
        ("NO_SPECIAL", any(c in "!@#$%^&*" for c in p)),
    ]
    answer = "STRONG"
    for name, ok in rules:
        if not ok:
            answer = name
            break
    out.append(answer)
print("\n".join(out))
