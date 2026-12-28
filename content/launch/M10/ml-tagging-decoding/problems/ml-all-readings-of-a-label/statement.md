A microphone cuts the sound of a train name into $T$ short frames. For every frame a model gives the log chance of each of $K$ symbols. Symbol `0` means **silence**; the symbols `1` to `K-1` are sounds.

A frame path picks one symbol for each frame. It is read like this: first every run of equal neighbours becomes one symbol, then all the silences are removed. So `1 1 0 1 2 2` is read as `1 1 2`, and `1 1 1 2 2 0` is read as `1 2`.

We know the right label, but not which frame belongs to which sound. So we want the chance of the label over **all** the paths $\pi$ that are read as exactly this label:

$$\log P = \log \sum_{\pi\ \text{read as label}} \; \prod_{t=1}^{T} p_t(\pi_t)$$

**Write `label_log_chance(logp, label)`.** `logp` has shape `(T, K)` and holds the natural logs $\log p_t(k)$; they are rounded, so a row may not add up to exactly 1: use them as given. `label` is a 1-D integer array of sounds, possibly empty. Return $\log P$ (natural log), or `-np.inf` when no path of `T` frames is read as the label.

$P$ itself can be far too small for a float. Do not change the inputs. The program around your function prints the word `impossible` for minus infinity.
