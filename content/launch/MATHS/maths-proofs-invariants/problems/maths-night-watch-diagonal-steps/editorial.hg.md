## Samasya

**Register ki pehli entry dhoondho jahan diagonal chalne wala time par pahunch nahi sakta.**

```text
Input    Output
4        4
2 2 0
5 1 1
7 1 -1
8 4 -1
```

Entries 1 se 3 pass hain. Entry 4 chahti hai ki `x` ek minute me 3 chale, to jawab 4 hai.

## Samasya samjho

- Wo har minute chalta hai, rukna mumkin nahi.
- Ek baar me sirf do paas wali entries matter karti hain.
- Minute 0 par `(0, 0)` entry number zero jaisa hai.

> **Note:** Pehla toota hua pair hi jawab deta hai, kyunki usse pehle ke saare pairs ek ke baad ek chale ja sakte hain.

## Hal tak pahuncho

### Example 1: sahi colour wala square jo phir bhi galat hai

Ek entry lo: minute 3, square (2, 2). Har diagonal step x + y ko even rakhta hai, aur 4 even hai, to colour theek lagta hai. Par x har minute 1 badalta hai, to 3 minute baad x odd hoga. Isliye x = 2 namumkin hai.

**Kyun ye example?** Isse dikhta hai ki yahan board ka ek colour kaafi nahi; har coordinate ki apni parity hai.

### Brute force

Saare mumkin squares ka set rakho aur minute-minute aage badhao. Billion tak ke minutes me ye kabhi khatam nahi hoga.

### Optimal

`d` minute baad har coordinate `d` values ke jod se badla hai, har value +1 ya -1. Aisa jod -d aur d ke beech hota hai aur uski parity `d` jaisi hoti hai. Har aisi value ban sakti hai, aur x aur y alag chune jaate hain. To har entry ko pichhli entry se milao.

## Code likho

Input padho, `firstWrong` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-night-watch-diagonal-ste-run]]

Time complexity O(n) hai aur extra space O(1) besides the input hai.

Aam galti: sirf x + y ka colour check karna, ya har entry ko shuru se milana. Aur agli check se pehle nayi entry par aana mat bhoolo.

**Invariant batata hai kya namumkin hai; walk bana kar dikhana batata hai ki baaki mumkin hai.**
