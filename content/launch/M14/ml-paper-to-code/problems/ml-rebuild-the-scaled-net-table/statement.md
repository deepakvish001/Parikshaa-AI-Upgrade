The report below is invented for this problem. It scales one small image net to several sizes and prints a table of parameters and multiply-adds. It says that scaled widths and depths are rounded, but not how. Find the rounding that gives the printed table, then work out rows that the table does not have.

### Setup

The base net takes an image of $R \times R$ with 3 channels. Its layers, in order:

- **Stem:** a $3 \times 3$ convolution, stride 2, to $c_0$ channels.
- **Stages:** stage $i$ has $r_i$ blocks with kernel $k_i$, first stride $s_i$, expansion $e_i$ and $c_i$ output channels.
- **Head:** a $1 \times 1$ convolution to $c_h$ channels, the mean over all places, and a fully connected layer with bias to $C$ classes.

A **block** from $p$ to $q$ channels with stride $s$ has three convolutions, and $h = e \cdot p$:

1. $1 \times 1$, from $p$ to $h$ channels, stride 1. It is left out when $e = 1$.
2. $k \times k$ depthwise, $h$ channels in $h$ groups, stride $s$.
3. $1 \times 1$, from $h$ to $q$ channels, stride 1.

In a stage only the first block has stride $s_i$ and takes the channels of the layer before; the others have stride 1 and go from $c_i$ to $c_i$. Shortcuts cost nothing.

### Method

A scaled net has a width factor $w$, a depth factor $d$ and an image size $R$. Both factors are given in **hundredths** (`110` means 1.10), and all rounding is on exact values. Every channel number $c_0$, $c_i$ and $c_h$ becomes $W(w \cdot c)$, and every $r_i$ becomes $D(d \cdot r_i)$. With the divisor $u$, the width rule $W(z)$ is one of:

- `0` nearest: the multiple of $u$ nearest to $z$, a half goes up, but at least $u$.
- `1` guarded: as rule 0; if the result is less than $0.9 \cdot z$, add $u$ to it.
- `2` up: the smallest multiple of $u$ that is at least $z$.
- `3` down: the largest multiple of $u$ that is at most $z$, but at least $u$.

The depth rule $D(z)$ is one of `0` up to a whole number, `1` nearest whole number (a half goes up, at least 1), `2` down (at least 1).

### What is reported

- **Size:** a stride $s$ convolution turns a side of $n$ into $n / s$, rounded up.
- **Parameters:** a convolution $k \times k$ from $a$ to $b$ channels in $g$ groups has $k^2 \cdot (a / g) \cdot b$ weights and no bias. Each convolution is followed by a normalisation with 2 parameters for each output channel. The last layer has $c_h \cdot C + C$.
- **Multiply-adds:** weights of a convolution times its output places (output side squared), plus $c_h \cdot C$ for the last layer. Normalisation, bias and the mean count as 0.

All table numbers are exact. Exactly one pair of rules gives the whole table.

**Write three functions**, each used by the next:

- `scaled(base, w, d, u, wrule, drule)` returns the channel numbers (stem, stages, head) and the block numbers of the stages.
- `cost(base, w, d, size, u, wrule, drule)` returns the parameters and multiply-adds.
- `rebuild_table(base, u, rows, asked)` returns the width rule, the depth rule and the cost of every asked net.

The program around your functions reads the cases and prints the results.
