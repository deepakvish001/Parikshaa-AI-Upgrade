Binary tree ki `k` camp huts se minute `0` par teams failti hain. Sabse aakhir me check hone wali hut aur uska minute batao.

- Har hut ka apna number hai. Raaste hut ko uske children se jodte hain.
- Har pahunchi hui hut se koi **saari** judi huts ki taraf chalta hai, upar bhi aur neeche bhi.
- Ek raasta `1` minute leta hai. Hut tab check hoti hai jab pehli team pahunchti hai.

**Aakhri check hui hut aur minute lautao.** Aakhri minute par kai huts hon to sabse chhota number lo.

Function `lastHut(root, camps)` likho (Python aur C me: `last_hut`) jo hut aur minute lautaye.
