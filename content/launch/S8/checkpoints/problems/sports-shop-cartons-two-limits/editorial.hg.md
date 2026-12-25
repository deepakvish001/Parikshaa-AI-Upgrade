## Samasya

**Sabse chhoti carton strength batao jisse saare items, kram me, k cartons me fit hon jinme zyada se zyada c items aate hain.**

```text
Input           Output
6 3 2           80
1 1 1 1 40 40
```

6 items, 3 cartons aur har ek me zyada se zyada 2 items hain, to har carton theek 2 leta hai. Jode (1, 1), (1, 1) aur (40, 40) hain, aur sabse bhaari jode ka weight 80 hai.

## Samasya samjho

- Items ka kram badla nahi ja sakta.
- Carton par do limit hain: weight zyada se zyada `W` aur items zyada se zyada `c`.
- Agar `n > k × c` hai, to strength kuch bhi ho, jawab `-1` hai.

> **Note:** Item limit na hoti to sample me strength 40 kaafi hoti, to doosri limit sach me jawab badalti hai.

## Hal tak pahuncho

### Example 1: do cartons aur aakhir me ek bhaari item

Weights 4, 2, 7 lo, 2 cartons aur har ek me 2 items. Strength 7 se cartons (4, 2) aur (7) bante hain, to chalti hai. Strength 6 me weight 7 wala item aa hi nahi sakta. Jawab 7 hai.

**Kyun ye example?** Isse dikhta hai ki sabse bhaari item se chhoti value test karne ka matlab nahi.

### Brute force

Sabse bhaari item se shuru karke har strength try karo aur greedy pack karo. Jawab crores me ho sakta hai aur har try 100000 items padhta hai, to bahut slow hai.

### Optimal

Mazboot carton se packing kabhi mushkil nahi hoti, to chalne wali strengths upar ek block banati hain. Sabse bhaari item aur total weight ke beech binary search karo. Value test karne ke liye current carton me agla item daalo, aur weight paar ho ya c items ho chuke hon to naya carton lo. Greedy bharne se sabse kam cartons lagte hain.

## Code likho

Input padho, `smallestStrength` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sports-shop-cartons-two-limits-run]]

Time complexity O(n · log S), S is the total weight hai aur extra space O(1) hai.

Aam galti: sirf weight check karna aur item count bhool jaana.

**Jab badi limit sirf madad karti hai, to limit ko search karo aur greedy se test karo.**
