## Samasya

**Kamre 1 se kamre n tak ka sabse chhota raasta batao jisme kam se kam `k` tarah ki art dikhe.**

```text
Input   Output
3 2 1   3
0 5 0
1 2
1 3
```

Sirf kamre 2 me art hai aur wo exit ke raaste se hatkar hai. Meena usme jaakar wapas aati hai aur kamre 3 se nikalti hai, 3 darwaze.

## Samasya samjho

- Ek kind ek hi baar ginta hai, chahe kitne bhi kamron me ho.
- Kaunse `k` kinds dekhe, isse farak nahi padta.
- Kamre n par jaldi pahunchne se safar khatam nahi hota.

> **Note:** Wahi kamra bade set ke saath nayi haalat hai, isliye wapas jaana sahi ho sakta hai.

## Hal tak pahuncho

### Example 1: ek hall ke do side kamre

Hall kamra 1 hai, side kamre 2 aur 3 me kinds 1 aur 2 hain, aur exit kamra 4 hai. `k = 2` par wo 1, 2, 1, 3, 1, 4 chalti hai. Ye 5 darwaze hain.

**Kyun ye example?** Hall teen baar use hota hai, har baar alag set ke saath.

### Brute force

Har kamre aur set ki best length rakho, aur saare darwazon par tab tak chalo jab tak kuch na badle. 2000 kamron ki line me 2000 passes, yaani billion se zyada steps lagte hain.

### Optimal

Dekhe hue kinds ko 8 bits me likho. State ek kamra aur ye number hai, aur darwaze se guzarne par agle kamre ki state banti hai jisme uska bit jud jaata hai. Har move ki cost 1 hai, to kamre 1 se breadth-first search states ko darwazon ke kram me laati hai. Kamre n par kam se kam `k` bits wali pehli state jawab hai.

## Code likho

Input padho, `fewestDoors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:art-kinds-before-the-exit-run]]

Time complexity O(2^8 · (n + m)) hai aur extra space O(2^8 · n + m) hai.

Aam galti: kamre ko visited mark karna. Tab wo side kamre se dekhi hui cheez lekar kabhi wapas nahi aa sakti.

**Jo tum saath le jaate ho usse jagah ka matlab badle, to use state me rakho.**
