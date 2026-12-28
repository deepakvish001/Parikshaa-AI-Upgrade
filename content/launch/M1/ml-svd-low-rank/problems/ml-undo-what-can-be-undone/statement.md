A hall has `m` microphones and a sound desk with `n` faders. `A[i][j]` says how much microphone $i$ hears when fader $j$ goes up by 1. Every song wants its own loudness at the microphones, and the desk must find the faders $x$ for it.

Some mixes of faders hardly reach any microphone. If we use them, a tiny noise in the wish sends the faders up to 5000. So weak mixes are left out. To see them, write the table as a sum of **layers**:

$$A = \sum_l s_l \, u_l v_l^\top, \qquad s_1 \ge s_2 \ge \dots > 0$$

All $u_l$ have length 1 and are at right angles to each other, and so are all $v_l$. The number $s_l$ is the strength of layer $l$.

Song $j$ has its own `cuts[j]`:

1. keep only the layers with $s_l > \text{cuts}_j \cdot s_1$; call their sum $A_j$
2. look at all $x$ that make $\|A_j x - b_j\|$ as small as possible, where $b_j$ is the wish of the song, column $j$ of `B`
3. of these take the $x$ with the smallest length $\|x\|$

**Write `set_faders(A, B, cuts)`.** `A` is an `(m, n)` float array, `B` is `(m, songs)` and `cuts` has `songs` numbers. Return two arrays: the faders `X` of shape `(n, songs)`, one column per song, and the number of layers kept for each song. A table of zeros has no layers, and then all faders stay at 0.

Every ready call of `np.linalg` is allowed.
