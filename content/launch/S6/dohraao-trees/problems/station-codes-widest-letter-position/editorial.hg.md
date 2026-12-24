## Samasya

**Codes me sabse zyada alag shuruaaton wali position batao.**

```text
Input   Output
3       1 2
ab
ac
b
```

Codes `ab`, `ac` aur `b` se position 1 par do aur position 2 par do shuruaatein banti hain. Chhoti position jeetti hai.

## Samasya samjho

- Length `d` ki shuruaat ke liye code me kam se kam `d` letters chahiye.
- Jo codes shuruaat share karte hain, wo ek hi baar ginti hai.
- Repeat hue codes se kuch nahi badalta.

> **Note:** Aage ki positions par ginti phir ghat sakti hai, kyunki chhote codes bahar ho jaate hain.

## Hal tak pahuncho

### Example 1: teen chhote codes

`dli`, `dls` aur `bpl` lo. Position 1 par `d` aur `b` hain. Position 2 par `dl` aur `bp`. Position 3 par `dli`, `dls` aur `bpl`, to jawab position 3, ginti 3 hai.

**Kyun ye example?** Do codes der se alag hote hain, isliye sabse chaudi position pehli nahi hai.

### Brute force

Har position ke liye har lambe code ke pehle `d` letters set me jama karo. Ek bahut lamba code aur bahut positions ho to bahut copying dohrayi jaati hai.

### Optimal

Trie me har alag shuruaat ka ek node hota hai, aur node ki depth uski length hai. Codes daalo aur har naye node par us depth ke counter me 1 jodo. Aakhir me position 1 se counters scan karo aur pehli sabse badi value rakho.

## Code likho

Input padho, `widestPosition` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:station-codes-widest-letter-po-run]]

Time complexity O(total length) hai aur extra space O(26 · total length) hai.

Aam galti: nodes ki jagah codes ginna. Same start wale do codes ek hi shuruaat hain.

**Trie ka ek node theek ek shuruaat hai.**
