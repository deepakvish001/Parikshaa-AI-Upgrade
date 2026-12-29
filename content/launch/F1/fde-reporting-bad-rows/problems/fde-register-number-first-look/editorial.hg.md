## Samasya

**Ek column ko ginti aur shapes se samjhao, aur wo rows batao jo baaki se alag dikhti hain.**

```text
Input
1
{"cells": ["KVM/0118", "KVM/0119", null, "KVM/0120 ", "KVM-0121", 122, "KVM/0119"], "first_row": 5, "empty_words": ["na"], "rare": 20}

Output
{"different": 5, "empty": 1, "filled": 6, "look": [9, 10], "shapes": [["AAA/9999", 4, "KVM/0118"], ["999", 1, "122"], ["AAA-9999", 1, "KVM-0121"]], "spaced": 1}
```

Saat cells, ek khaali. Chaar values `AAA/9999` jaisi hain. Ek mein dash hai, aur ek ke letters kho gaye aur wo number bankar aayi. Yahi do rows hain jinke baare mein clerk se poochna hai.

## Samasya samjho

- Pehle saaf karo, phir gino. Shape saaf value se banti hai.
- "Rare" sirf bhare cells ke hisaab se naapa jaata hai.
- Number wala cell aur text wala cell ek hi value rakh sakte hain.

> **Note:** Register column mein number ka matlab aksar ye hota hai ki shuru ke zeros kho gaye. Sheet dobara maango, us column ko text rakhkar.

## Hal tak pahuncho

### Example 1: das cells ka column, aadhe khaali

Bhare hain `K1`, `K2`, `K3`, `K4` aur `77`. `rare` 25 ho to shape `99` 5 mein 1 hai, yaani 20 percent, isliye rare hai. Saare das cells se naapo to `A9` 40 percent aur `99` 10 percent hota; badi limit par sahi shape bhi pakdi jaati.

**Kyun ye example?** Ye dikhata hai ki khaali cells ko percent se bahar kyun rakhna hai.

### Brute force

Saaf values list mein rakho aur har shape ke liye us par dobara chalo. Paanch shapes ke liye theek hai, par free text column mein dheema hai, jahan lagbhag har value ki apni shape hoti hai.

### Optimal

Column par ek baar neeche chalo. Cell ko value mein badlo, khaali chhodo, character by character shape banao, aur use ek dict mein gino jo pehla example bhi rakhta hai. Phir shapes ko sort karo, aur bachi values par ek baar aur chalkar rare shapes ki rows likho.

## Code likho

Input padho, `profile` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for n cells, and sorting the shapes hai aur extra space O(n) hai.

Aam galti: Cell ko `if not cell` se jaanchna. Python mein number 0 false hai, aur ek asli entry khaali ban jaati hai.

**Vaakya par bharosa karne se pehle shapes dekho.**
