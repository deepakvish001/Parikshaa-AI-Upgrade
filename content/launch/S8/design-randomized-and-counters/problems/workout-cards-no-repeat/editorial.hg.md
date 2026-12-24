## Samasya

**Diye gaye random niyam se exercise numbers bina repeat ke baanto.**

```text
Input   Output
3 1 6   2
D       1
D       3
D       2
D       2
R
D
```

3 cards me draws places 1, phir 0, phir 0 padhte hain, aur 2, 1, 3 milte hain. Phir deck nayi ho jaati hai aur draw chalta rehta hai.

## Samasya samjho

- `state` sirf `draw` par aage badhta hai.
- Deck aakhri card ke baad ya `restart` par nayi hoti hai.
- Same seed hamesha same cards deta hai, isliye tests unhe jaanch sakte hain.

> **Note:** `state × 48271` 32 bits se bada hota hai, to 64-bit type lo.

## Hal tak pahuncho

### Example 1: chuni hui places wali 4 cards ki deck

Cards 1, 2, 3, 4 hain. Maano draw place 1 padhta hai: jawab 2 aur card 4 wahan aata hai, deck 1, 4, 3. Agla draw place 2 padhe to jawab 3 aur deck 1, 4.

**Kyun ye example?** Isse dikhta hai ki line bina gap ke kaise rehti hai.

### Brute force

Har badlaav likho aur place padhne ke liye poora record dhoondho. 50000 draws me ye billions steps hai. 10^9 cards ki asli list banana bhi namumkin hai.

### Optimal

q draws zyada se zyada q places badalte hain. Baaki places me abhi bhi p + 1 hai. To sirf badli hui places map me rakho. Draw ke liye place p aur place left - 1 map se padho, doosra card p me likho, aur left ghatao. Nayi deck ke liye left = n karo aur map khaali karo. Har call average O(1) hai.

## Code likho

Ek `WorkoutCards` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:workout-cards-no-repeat-run]]

Time complexity O(1) average per call hai aur extra space O(min(q, n)) hai.

Aam galti: `left` reset karna par map nahi, jisse purane hile cards nayi deck me aa jaate hain.

**Bahut bada array jo zyadatar anchhua ho, ek chhota map ban sakta hai.**
