A show lasts `n` minutes, numbered `1` to `n`, with `m` light layers. **Count the restful clips.**

- Layer `i` is on during every minute from `left[i]` to `right[i]`, both ends included, and off at all other minutes.
- Two layers may have exactly the same times; they are still two separate layers.
- A **clip** is a block of consecutive minutes `l, l+1, ..., r`.
- A clip is **restful** if **every layer** is on for an **even** number of minutes inside it. Zero is even.

Write the function `restfulClips(n, left, right)` (in Python and C: `restful_clips`) that returns this count.
