A railway station turns its loudspeaker announcements into text. The sound is cut into `T` short slices called **frames**. For every frame the model gives one raw score to each of `K` symbols, numbered `0` to `K-1`. One of them, `blank`, means "no letter here".

The text is read off like this:

1. In every frame take the symbol with the **largest score**; if several are equal, the smallest number.
2. Frames **next to each other** with the same symbol form one **run**. Each run is one symbol, however long it is.
3. Runs of `blank` are thrown away. The others, in order, are the text.

For every symbol kept, report its number, the first and the last frame of its run (counted from 0, both included), and its **confidence**: the plain mean, over the frames of the run, of the probability of that symbol. The probabilities of frame $i$ come from its scores $s_i$:

$$p_i(k) = \frac{\exp(s_i(k))}{\sum_{j=0}^{K-1} \exp(s_i(j))}$$

**The program in the starter is broken in two places.** The staff report: "A letter spoken twice, like the two `l` in `Dilli`, comes out only once, although the model heard a gap between them. And on loud recordings, where scores are large, the output is nonsense or `nan`." Find both faults and repair `read_frames(scores, blank)`.

`scores` is a float array of shape `(T, K)`. Return four arrays of the same length: symbols, first frames, last frames, confidences. They may all be empty. Do not change the inputs.
