## Samasya

**Wo padosi beats gino jinke sur alag hain.**

```text
Input   Output
ssrgg   2
```

ssrgg me pairs ss, sr, rg aur gg hain. Sirf sr aur rg alag hain, to jawab 2 hai.

## Samasya samjho

- `s` ka har letter ek beat hai.
- Badlaav padosiyon ke ek pair ka hota hai, isliye badlaav beats se kam se kam ek kam hote hain.
- Jo sur baad me wapas aaye, har badlaav par dobara gina jaata hai.

> **Note:** Ye alag letters ki ginti nahi hai. abab dhun me 2 letters aur 3 badlaav hain.

## Hal tak pahuncho

### Example 1: wapas aane wali dhun

ppmmp lo. Pairs pp, pm, mm aur mp hain. Do pairs alag hain, pm aur mp, to ungliyan 2 baar hilti hain.

**Kyun ye example?** Sur p wapas aata hai, isse dikhta hai ki hum harkat ginte hain, alag sur nahi.

### Brute force

Saare padosi pairs ki list banao aur alag letters wale gino. Ye O(n) hai par ek doosri list rakhta hai.

### Optimal

Index 1 se shuru karo. Har index par ek jagah peeche dekho. Dono letters alag hon to 1 jodo.

## Code likho

Input padho, `noteChanges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flute-tune-note-changes-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: loop index 0 se shuru karke `s[-1]` padhna, jo zyadatar languages me galat hai aur Python me aakhri letter se milaata hai.

**Badlaav wale sawaal padosi pairs ke sawaal hote hain.**
