Compute the log probability of a label under CTC: the total chance of **all** frame paths that read as that label.

A sound is cut into $T$ short frames. For every frame a model gives the log chance of each of $K$ symbols. Symbol `0` means **silence**; the symbols `1` to `K-1` are sounds. A frame path picks one symbol per frame. To read it, every run of equal neighbours becomes one symbol, then all the silences are removed. So `1 1 0 1 2 2` reads as `1 1 2`, and `1 1 1 2 2 0` reads as `1 2`.

Over all paths $\pi$ that read as exactly the label:

$$\log P = \log \sum_{\pi\ \text{read as label}} \; \prod_{t=1}^{T} p_t(\pi_t)$$

**Write `label_log_chance(logp, label)`.** `logp` has shape `(T, K)` and holds the natural logs $\log p_t(k)$; they are rounded, so a row may not add up to exactly 1: use them as given. `label` is a 1-D integer array of sounds, possibly empty. Return $\log P$ (natural log), or `-np.inf` when no path of `T` frames reads as the label.

$P$ itself can be far too small for a float. Do not change the inputs. The program around your function prints the word `impossible` for minus infinity.
