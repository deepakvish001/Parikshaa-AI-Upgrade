Checking a question against every stored vector is slow. This section builds a graph in which every point keeps only a few links, yet a walk along the links reaches the right corner quickly. Build it as described.

### Setup

There are $n$ points, numbered from 0, with whole-number coordinates. $d(x, y)$ is the **plain** straight-line distance (with the square root). "Nearer" always breaks ties by the **smaller number**: of two points at the same distance, the one with the smaller number is nearer.

A graph stores for each point $p$ a set $N(p)$ of out-links: at most $R$ points, never $p$ itself. A link from $p$ to $j$ does not mean a link back.

### Method

**Search.** Given a question $q$, a start point $s$ and a list size $L$: the list begins with only $s$. Again and again, take the point of the list nearest to $q$ that is not yet **opened**, open it, put all its out-links on the list (no point twice), then keep only the $L$ points of the list nearest to $q$. Stop when every point of the list is opened. The search gives the list, nearest first, and the set of all points it opened, also those that later fell off the list.

**Prune.** Given a point $p$, a set of candidates $C$ and a number $\alpha \ge 1$: first add the present $N(p)$ to $C$, take $p$ out of $C$ and empty $N(p)$. Then, while $C$ is not empty: move the candidate $c$ nearest to $p$ from $C$ into $N(p)$; stop if $N(p)$ now has $R$ points; otherwise throw out of $C$ every $x$ with

$$\alpha \cdot d(c, x) \le d(p, x)$$

**Build.** At first point $i$ links to $i+1, i+2, \dots, i+\min(R, n-1)$, counted modulo $n$. The start $s$ is the point with the smallest sum of **squared** distances to all points (the smaller number on a tie). Then make two passes over the points in the given order: the first pass uses $\alpha = 1$, the second uses the given $\alpha$. For each point $p$ of a pass:

1. Search for $p$ itself from $s$ with list size $L$.
2. Prune $p$ with the **opened** points of that search as candidates.
3. For every $j$ now in $N(p)$ in turn: if $p$ is not in $N(j)$, add it. If $N(j)$ then has more than $R$ points, prune $j$ at once, with no further candidates.

$\alpha$ comes as `tenths`, a whole number: $\alpha$ is `tenths` divided by 10. Equality in the pruning rule does happen in the tests, and it must throw $x$ out.

### What is reported

The program around your functions prints the start; for each pass the number of links in the whole graph and the links of the start; for each question the number of opened points and the $k$ nearest points of the list; and at the end how many of these are among the true $k$ nearest.

**Write three functions, each used by the next:**

- `search(X, links, s, q, L)` returns the list (numbers, nearest first) and the opened points. `X` has shape `(n, d)`, `q` has shape `(d,)`, `links[i]` holds the out-links of `i`.
- `prune(X, links, p, cands, tenths, R)` changes `links[p]`.
- `build(X, order, R, L, tenths)` returns `s` and the two graphs, after pass 1 and after pass 2.
