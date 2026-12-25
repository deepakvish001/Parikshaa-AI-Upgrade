## Samasya

**Har do keepers ke signal ko direction do taaki theek `k` keepers do hops ke andar sab tak pahunchein.**

```text
Input   Output
1       YES
5 3     01011
        00111
        10011
        00001
        00000
```

Keepers 1, 2, 3 ring me signal dete hain, to har ek baaki do tak pahunchta hai. Teeno 4 aur 5 ko signal dete hain, to wo chief hain. Keepers 4 aur 5 ring se sunte hain aur wapas nahi bhej sakte.

## Samasya samjho

- Har pair ko theek ek direction milti hai.
- Chief beech me zyada se zyada ek keeper le sakta hai.
- `k` saare chiefs ginta hai, kam se kam ya zyada se zyada nahi.

> **Note:** Har plan me kam se kam ek chief hota hai, wo keeper jo sabse zyada ko signal deta hai.

## Hal tak pahuncho

### Example 1: paanch chiefs

Teen ki ring `1 → 2 → 3 → 1` se shuru karo aur keepers 4, 5 jodo. 4, 5 ko signal de, 1, 2, 3 keeper 4 ko, aur 5 keepers 1, 2, 3 ko. Keeper 4, 5 tak aur phir ring tak pahunchta hai. Keeper 5 ring tak seedhe aur 4 tak kisi ek ke through. Purana keeper 5 tak 4 ke through pahunchta hai.

**Kyun ye example?** Isse dikhta hai ki do keepers jodne par sab chief hi rehte hain.

### Brute force

Saare `2^(n(n−1)/2)` plans try karo aur chiefs gino. Ye lagbhag aath keepers par hi atak jaata hai.

### Optimal

Pehle problem chhoti karo: aisa core lo jahan sab chief hon aur core baaki sabko signal de. Core wale baaki tak ek step me pahunchte hain, aur bahar se koi core tak nahi, to chiefs theek core hi hain. Ab core banao. `old → a → b → old` ke saath `a`, `b` jodne se gun bana rehta hai, to size 1 se har odd size milti hai. Haath se ya chhoti search se mila chhe keepers ka plan 6 se har even size deta hai. Do ka core namumkin hai, aur chaar ka bhi. `k = 4` aur `n ≥ 5` ke liye paanch keepers ka plan lo jisme theek chaar chiefs hon. `n = 4` par wo nahi hota.

## Code likho

Input padho, `chiefKeepers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exactly-k-chief-keepers-lamp-s-run]]

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: bhoolna ki chaar special hai, ya paanchva keeper madad kar sakta ho tab bhi `NO` kehna.

**Sab-chief wala case solve karo, phir baaki sabko uske neeche chhupa do.**
