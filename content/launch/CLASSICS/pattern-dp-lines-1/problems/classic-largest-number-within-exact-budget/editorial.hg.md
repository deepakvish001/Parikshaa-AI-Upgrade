## Samasya

**Digit stickers se, theek budget kharch karke, sabse bada number banao.**

```text
Input               Output
10                  733
5 6 3 9 9 9 4 9 9
```

10 rupaye me zyada se zyada teen stickers aate hain, daam 3, 3 aur 4. Ye digits 3, 3 aur 7 hain, yaani 733.

## Samasya samjho

- `price[d]` digit `d` ke ek sticker ka daam hai, aur har digit baar-baar le sakte ho.
- Paisa aakhri rupaye tak kharch hona chahiye.
- Jawab text hai, aur `0` ka matlab kuch fit nahi hota.

> **Note:** Zyada digits wala number hamesha bada hota hai, digits chahe jo hon. Isliye pehle length, phir digits.

## Hal tak pahuncho

### Example 1: ek chhota budget

Digit 2 ka daam 2, digit 5 ka 3 aur baaki sab ka 9 maano, budget 7. Teen stickers 2 + 2 + 3 se bante hain, chaar nahi. Digits 2, 2 aur 5 hain, to jawab 522.

**Kyun ye example?** Bada digit 5 do baar nahi aata, kyunki do 5 aur ek 2 ke liye 8 rupaye chahiye.

### Brute force

Har digit ki har ginti try karke sabse bada number rakho. 5000 ke budget me tareeke bahut hi zyada hain.

### Optimal

`most[money]` bharo, yaani theek utne paise me max stickers, 0 se upar ki taraf; namumkin rakam par -1. Phir budget se shuru karo aur digits 9 se 1 tak try karo. Digit sahi hai agar uske baad bache paise ab se ek kam sticker de sakte hain. Use lo aur paise khatam hone tak dohrao.

## Code likho

Input padho, `largestNumber` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-largest-number-within-run]]

Time complexity O(9 · budget) hai aur extra space O(budget) hai.

Aam galti: namumkin rakam ko 0 chhod dena, jisse chalte-chalte paise bache reh jaate hain.

**Pehle jawab ki length tay karo, phir baayein se sabse bada mumkin digit bharo.**
