Solve a least squares problem per song after dropping the weak layers of `A`.

`A[i][j]` says how much microphone $i$ hears when fader $j$ goes up by 1. Weak mixes of faders would send the faders very high (up to 5000) on tiny noise, so they are left out. Write

$$A = \sum_l s_l \, u_l v_l^\top, \qquad s_1 \ge s_2 \ge \dots > 0$$

with the $u_l$ of length 1 and at right angles to each other, and the same for the $v_l$. $s_l$ is the strength of layer $l$.

Song $j$ has its own `cuts[j]`. For song $j$:

1. keep only the layers with $s_l > \text{cuts}_j \cdot s_1$; call their sum $A_j$;
2. take all $x$ that make $\|A_j x - b_j\|$ smallest, where $b_j$ is column $j$ of `B`;
3. of these, take the $x$ with the smallest $\|x\|$.

**Write `set_faders(A, B, cuts)`.** `A` is an `(m, n)` float array, `B` is `(m, songs)` and `cuts` has `songs` numbers.

**Return two arrays: the faders `X` of shape `(n, songs)`, one column per song, and the number of layers kept for each song.** A table of zeros has no layers; then all faders are 0. Every ready `np.linalg` call is allowed.
