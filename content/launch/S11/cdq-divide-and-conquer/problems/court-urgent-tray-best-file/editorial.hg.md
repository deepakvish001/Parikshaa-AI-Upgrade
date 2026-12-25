## Samasya

**Har sawaal ke liye tray ki fit hone wali files me sabse badi urgency aur uski ginti nikaalo.**

```text
Input      Output
5          9 1
1 5 10 7   7 1
1 3 20 9
3 6 8
2 2
3 6 8
```

Pehle sawaal par dono files tray me hain aur dono fit hain, to jawab 9, ginti 1. Phir file 2 nikalti hai, aur wahi sawaal 7, ginti 1 deta hai.

## Samasya samjho

- File tab fit hai jab uska claim zyada se zyada `A` ho aur din kam se kam `B`.
- Entry `2 k` sirf kind 1 ki entries ginti hai.
- Jawab me do numbers hain, aur kuch fit na ho to `0 0`.

> **Note:** Maximum kuch bhool nahi sakta. File nikalne ke baad purana maximum ye nahi batata ki agli best file kaunsi hai.

## Hal tak pahuncho

### Example 1: do sawaalon ke beech ek file

Ek file sawaal 0 se pehle aati hai aur sawaal 4 ke baad jaati hai. Wo sawaal 0 se 4 tak zinda hai. 8 sawaalon me ye range bas do tree nodes hai: 0 se 3 wala node aur leaf 4.

**Kyun ye example?** File ko insert aur delete karne ke bajaay do jagah rakha jaata hai, aur un nodes ke neeche ka har sawaal use dekh leta hai.

### Brute force

Har sawaal par har file check karo. 40000 entries me worst case karib 400 million checks hain, bahut slow.

### Optimal

Saari entries padho. Har file ko sawaal numbers ki wo range do jinme wo zinda hai, aur use range ko dhakne wale O(log q) segment tree nodes me jodo. Har node par files aur sawaal claim se sort karo. Sawaalon par sweep karo, chhote claim wali files ko din par bane (upar se gine) Fenwick tree me daalo jo sabse badi urgency aur uski ginti rakhta hai. Sawaal apne leaf ke upar ke saare nodes ke nateeje jodta hai: badi value badal deti hai, barabar value apni ginti jodti hai.

## Code likho

Input padho, `urgentFiles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:court-urgent-tray-best-file-run]]

Time complexity O(q log² q) hai aur extra space O(q log q) hai.

Aam galti: do nodes ki sabse badi urgency barabar ho tab badi ginti le lena. Ginti jodni padti hai.

**Hatana mushkil ho to har item ko lifetime do aur sirf insert karo.**
