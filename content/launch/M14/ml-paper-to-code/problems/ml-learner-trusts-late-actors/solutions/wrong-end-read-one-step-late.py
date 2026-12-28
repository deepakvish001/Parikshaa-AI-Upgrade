import sys
import numpy as np


def log_softmax(logits):
    z = logits - logits.max(axis=-1, keepdims=True)
    return z - np.log(np.exp(z).sum(axis=-1, keepdims=True))


def log_prob(logits, actions):
    return np.take_along_axis(log_softmax(logits), actions[..., None], axis=-1)[..., 0]


def vtrace(log_pi, log_mu, rewards, done, values, boot, gamma, rho_bar, c_bar):
    ratio = np.exp(np.minimum(log_pi - log_mu, 50.0))
    rho = np.minimum(rho_bar, ratio)
    c = np.minimum(c_bar, ratio)
    disc = gamma * (1.0 - np.vstack([done[1:], np.zeros_like(done[:1])]))
    after = np.vstack([values[1:], boot[None]])
    delta = rho * (rewards + disc * after - values)
    gap = np.zeros_like(values)
    carry = np.zeros_like(boot)
    for s in range(len(values) - 1, -1, -1):
        carry = delta[s] + disc[s] * c[s] * carry
        gap[s] = carry
    v = values + gap
    v_after = np.vstack([v[1:], boot[None]])
    return v, rho * (rewards + disc * v_after - values)


def logit_grad(logits, actions, adv):
    hit = np.arange(logits.shape[-1]) == actions[..., None]
    return adv[..., None] * (np.exp(log_softmax(logits)) - hit)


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
