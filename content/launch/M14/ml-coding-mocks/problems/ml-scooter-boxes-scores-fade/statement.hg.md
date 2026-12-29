Overlap wale detection boxes ko delete karne ki jagah unke scores ghatao (soft-NMS).

**`fade_and_pick(boxes, scores, mode, value, floor, keep)` likho.** `boxes` `(n, 4)`, rows `x1, y1, x2, y2`, 0 se numbered, har ek ka ek score.

$$o(A, B) = \frac{\text{area}(A \cap B)}{\text{area}(A \cup B)}$$

Ye dohrao:

1. Abhi tak na chune boxes mein **is pal** ka sabse bada score lo.
2. Wo `floor` se neeche ho to ruko. Warna box chuno aur ye score note karo.
3. Har na chune box ka score $s$, chune box se uske overlap $o$ ke hisaab se ghatao:
   - `mode` `"cut"`: $o > \text{value}$ ho to $s \cdot (1 - o)$; warna waisa hi.
   - `mode` `"smooth"`: har box ko milta hai

$$s \cdot \exp\left(-\frac{o^2}{\text{value}}\right)$$

`keep` boxes chun liye jaayein to bhi ruko.

`1e-9` tak alag scores barabar hain, `floor` se compare mein bhi. Step 1 mein sabse bade ke barabar saare scores mein sabse chhota row number lo.

**Chune hue row numbers (0 se) chunne ke order mein, aur unke note scores return karo.** Inputs ko mat badalna.
