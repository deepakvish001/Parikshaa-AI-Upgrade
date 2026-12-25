## Samasya

**Kaam ko runs me baanto, jahan cooling ke andar wale kaam judte hain, aur runs aur busy minute batao.**

```text
Input   Output
4 3     2 23
10 16
0 6
8 9
30 32
```

Har judne wala kaam run lamba karta hai, to cooling 2 se 3 se 5 hoti hai. Sirf minute 30 wala kaam pahunch se bahar hai.

## Samasya samjho

- Cooling `floor((E - S) / q)` poore run ki hai, ek kaam ki nahi.
- Theek cooling khatam hote waqt shuru hone wala kaam bhi judta hai.
- Run ka end uske kaamon me sabse bada end hai.

> **Note:** Sirf overlap wale kaam merge karna kaafi nahi, kyunki pahunch run ke end se aage jaati hai.

## Hal tak pahuncho

### Example 1: badhti pahunch

q = 2 par kaam 0 se 4 ki pahunch 6 hai. 6 se 8 wala judta hai, aur ab run 0 se 8 ki pahunch 12 hai. 11 wala bhi judta hai, jabki pehla run akela wahan tak nahi pahunchta.

**Kyun ye example?** Judne ke baad ki pahunch agle kaam ka faisla karti hai.

### Brute force

Run kholo aur bache kaamon me baar baar pahunch wala kaam dhoondo. 30000 kaam par ye karodon checks hain.

### Optimal

Start se sort karo. Run `S..E` rakho. Agla start `E + (E - S) // q` tak ho to `E = max(E, e)`. Run sirf lamba hota hai, to pahunch ghatti nahi. Warna run band: baad ke saare kaam aur bhi der se shuru hote hain. Uski length aur cooling jodo aur naya run kholo. 64-bit use karo.

## Code likho

Input padho, `millBlocks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flour-mill-cooling-time-blocks-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: maximum liye bina `E = e` likhna.

**Jab group ki pahunch sirf badh sakti hai, tab sorting kaam karti hai.**
