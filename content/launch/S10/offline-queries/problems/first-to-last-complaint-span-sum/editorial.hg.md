## Samasya

**Hisse ke saare gharon ke liye pehli se aakhri entry ki doori jodo.**

```text
Input       Output
5 2         6
4 8 4 8 4   2
1 5
2 4
```

4, 8, 4, 8, 4 me ghar 4 positions 1, 3, 5 par aur ghar 8, 2 aur 4 par hai. Spans 4 aur 2. Entries 2 se 4 me ghar 4 ek hi baar hai, to sirf 8 ke 2 judte hain.

## Samasya samjho

- Positions register me gini jaati hain.
- Sirf `l..r` ke andar wali entries matter karti hain.
- Jod 32 bits se bada ho sakta hai.

> **Note:** Pehli aur aakhri position sawaal ke dono siron se badalti hain. Padosi entries ke gaps nahi badalte.

## Hal tak pahuncho

### Example 1: teen entries wala ek ghar

Ghar 6 positions 2, 5 aur 9 par lo. Span 7 = 3 + 4. r = 5 par position 2 par 3 jodo. r = 9 par position 5 par 4 jodo. 3 se shuru sawaal sirf 3 ke baad ki positions jodta hai aur 4 paata hai, jo 9 - 5 hai, bilkul sahi.

**Kyun ye example?** Isse dikhta hai ki gap ka pehla sira l se pehle ho to wo khud hi hat jaata hai.

### Brute force

Har sawaal ke liye pehli aur aakhri positions dobara banao, lagbhag hazaar million steps.

### Optimal

Ghar ka span uski padosi entries ke gaps ka jod hai. Gap (p, r) tabhi gina jaata hai jab l <= p ho aur baad wala sira andar ho. Sawaalon ko r ke kram me answer karo. Entry r aaye to position p par r - p jodo. Tab rakha har gap r tak khatam hota hai, to positions l..r ka jod hi jawab hai. Fenwick tree dono kaam karta hai.

## Code likho

Input padho, `totalSpan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-to-last-complaint-span-s-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: gap ko position r par rakhna, jisse l se pehle shuru hone wale gaps bhi gine jaate hain.

**"Aakhri minus pehla" ko padosi gaps me todo.**
