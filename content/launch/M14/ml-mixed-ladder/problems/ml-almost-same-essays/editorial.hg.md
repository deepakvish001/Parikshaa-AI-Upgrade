## Samasya

**Un essay pairs ko gino jinke saanjhe words ka hissa kaafi bada hai, aur unse bane groups ko.**

```text
Input       Output
1           2 2 2
4 3 5 2
4 1 2 3 4
4 1 2 3 5
2 7 8
3 7 8 8
```

Essays 0 aur 1 mein milakar 1 se 5 tak words hain aur 1, 2, 3 saanjhe hain. Ye 5 mein se 3 hai, aur barabar hona kaafi hai.

## Samasya samjho

- Essay ke andar dobara likha word nahi ginta, tab bhi jab poochte hain ki word common hai ya nahi.
- Common words saanjhe hisse se bhi hat-te hain aur sizes se bhi.
- Group ke liye chain kaafi hai, chahe uske dono siron mein kuch saanjha na ho.

> **Note:** Is niyam ka ek nuksaan hai. Jab `common` se zyada essays bilkul same hon, unke saare words common ho jaate hain aur group gayab ho jaata hai. Asli jury pehle bilkul same copies hatayegi.

## Hal tak pahuncho

### Example 1: teen essays

Essays {1, 2}, {2, 3}, {2, 3, 4}. Word 2 ki list se pairs (0,1), (0,2), (1,2) milte hain, word 3 ki list se (1,2) dobara. To (1,2) mein 2 words saanjhe hain, aur dono mein milakar 2 + 3 - 2 = 3 words: 2/3.

**Kyun ye example?** Isse dikhta hai ki pair jitni baar aata hai wahi saanjha hissa hai.

### Brute force

Har essay ko har ek se milao. 12,000 essays par ye 72 million set comparisons hain, kai minute ka kaam.

### Optimal

Entries ko word se sort karo. Ek entry aur usse `step` jagah aage wali ka word tabhi ek hai jab dono essays us word ki list mein hon; ye `common` se chhote har step ke liye karo. Har pair ko ek number milta hai, aur barabar numbers ginne se saanjhe words milte hain. Whole numbers se jaancho aur paas hone wale pairs jodo.

## Code likho

Input padho, `copied_essays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(W log W + W · common) hai aur extra space O(W · common) hai.

Aam galti: Divide karke 0.6 jaise decimal se milana. Bilkul line par wala pair galat taraf gir sakta hai.

**Rare words ko batane do ki kaunse pairs dekhne layak hain.**
