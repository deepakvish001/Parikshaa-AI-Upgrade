import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, length, letters = A[1], A[2], A[3]
alphabet = {"mixed": "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ", "small": "abcdefghijklmnopqrstuvwxyz", "big": "QWERTYUIOP", "same": "aA"}[kind]
spots = set(rng.sample(range(length), min(letters, length)))
print("".join(rng.choice(alphabet) if i in spots else rng.choice("0123456789") for i in range(length)))
