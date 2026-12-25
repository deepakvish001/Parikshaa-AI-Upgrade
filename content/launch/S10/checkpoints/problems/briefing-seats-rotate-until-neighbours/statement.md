The briefing room has one long bench with seats `1` to `n`, and one cadet sits on each seat. When the instructor blows the whistle, every cadet moves **at the same time**: the cadet on seat `i` goes to seat `p[i]`. The numbers `p[1..n]` are all different, and they stay the same for every whistle.

Two cadets, now on seats `a` and `b`, must practise a cockpit drill together. They can start only when they sit **next to each other**: their seat numbers differ by exactly 1.

**Find the smallest number of whistles after which the two cadets sit next to each other.** It may be `0`. If this never happens, the answer is `-1`.

Write the function `firstWhistle(p, a, b)` (in Python and C: `first_whistle`) that returns this number.
