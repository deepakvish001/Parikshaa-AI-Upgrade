import sys
import numpy as np


def log_prob(logits, actions):
    pass


def vtrace(log_pi, log_mu, rewards, done, values, boot, gamma, rho_bar, c_bar):
    pass


def logit_grad(logits, actions, adv):
    pass


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        head = rows[at].split()
        T, B, K = int(head[0]), int(head[1]), int(head[2])
        gamma, rho_bar, c_bar = float(head[3]), float(head[4]), float(head[5])
        at += 1
        blocks = []
        for _ in range(6):
            blocks.append(np.array([row.split() for row in rows[at:at + T]], dtype=np.float64))
            at += T
        target = blocks[0].reshape(T, B, K)
        actor = blocks[1].reshape(T, B, K)
        actions = blocks[2].astype(np.int64)
        boot = np.array(rows[at].split(), dtype=np.float64)
        at += 1
        v, adv = vtrace(log_prob(target, actions), log_prob(actor, actions), blocks[3], blocks[4], blocks[5], boot, gamma, rho_bar, c_bar)
        grad = logit_grad(target, actions, adv)
        for table in (v, adv, grad.reshape(T, B * K)):
            for row in table:
                print(" ".join("%.8f" % x for x in row))


main()
