A planetarium show lasts `n` minutes, numbered `1` to `n`. The dome has `m` light layers. Layer `i` is switched on during every minute from `left[i]` to `right[i]`, both ends included, and it is off at all other minutes. Two layers may have exactly the same times. They are still two separate layers.

A **clip** is a block of consecutive minutes `l, l+1, ..., r`. The editor calls a clip **restful** if **every layer** is on for an **even** number of minutes inside the clip. Zero is even.

**Count the restful clips.**

Write the function `restfulClips(n, left, right)` (in Python and C: `restful_clips`) that returns this count.
