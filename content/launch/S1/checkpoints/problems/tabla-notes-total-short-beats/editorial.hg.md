## Samasya

**Dhun ke saare notes ki lambaai jodo.**

```text
Input       Output
5           17
L Q Q H T
```

Notes L, Q, Q, H aur T 8, 2, 2, 4 aur 1 short beats chalte hain, to dhun 17 ki hai.

## Samasya samjho

- `n` notes ki ginti hai.
- Har note chaar letters me se ek hai, aur har ek ki value tay hai.
- Letters spaces se alag hain.

> **Note:** Sirf note ka type maayne rakhta hai, dhun me uski jagah nahi.

## Hal tak pahuncho

### Example 1: ek chhoti dhun

Notes H, T, T aur L lo. 0 se shuru karo. H 4 jodta hai, to total 4. Har T 1 jodta hai, to 5 aur phir 6. L 8 jodta hai, to jawab 14 hai.

**Kyun ye example?** Isme teen alag letters hain aur ek letter do baar aata hai.

### Brute force

Chaar ginti se har letter alag gino, phir har ginti ko uski value se guna karke jodo. Ye sahi hai par list ko chaar baar padhta hai.

### Optimal

0 se shuru hone wala total rakho. Har note ke liye switch ya if ladder se 8, 4, 2 ya 1 chuno aur total me jodo. Aakhri note ke baad total print karo. Sabse bada total 800 hai.

## Code likho

Input padho, `tuneLength` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tabla-notes-total-short-beats-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: switch me `break` bhoolna, tab ek letter kai values jod deta hai.

**Letter ko number me badalne ka saaf tareeka switch hai.**
