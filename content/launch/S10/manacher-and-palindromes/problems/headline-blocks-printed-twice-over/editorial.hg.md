## Samasya

**Wo blocks gino jo ek palindrome do baar likhne se bane hain.**

```text
Input    Output
abaaba   2
```

`abaaba` ke beech wale gap par even palindromes `aa`, `baab` aur `abaaba` hain. Unke aadhe `a`, `ba` aur `aba` hain, to do gine jaate hain.

## Samasya samjho

- `P` ki length odd ya even dono ho sakti hai.
- Wahi letters doosri jagah hon to dobara gine jaate hain.
- Answer 2^31 se upar ja sakta hai.

> **Note:** `P` palindrome ho to `PP` ulta bhi `PP` hi hai, yaani `PP` even palindrome hai.

## Hal tak pahuncho

### Example 1: ek letter ki row

`aaaaaa` me length 1, 2 aur 3 ke aadhe 5, 3 aur 1 jagah fit hote hain, to count 9 hai.

**Kyun ye example?** Isse dikhta hai ki ginti length ke square jaisi badhti hai.

### Brute force

Har start aur har half length try karke milao, karib n^3 letter checks.

### Optimal

Separators daalo aur har centre ka radius nikalo. Jis gap ka even radius `R` letters hai, wahan length `L ≤ R` ka aadha tab chalta hai jab gap par khatam hone wala `L` length ka block palindrome ho. Separator string me uska centre `gap - L` hai, aur wo palindrome tabhi hai jab us centre ka radius gap tak pahunche. To `[gap-R, gap-1]` ke wo centres gino jinme `centre + radius ≥ gap`. Gaps sirf aage badhte hain, to saare centres Fenwick tree me daalkar shuru karo aur jab gap kisi centre ki reach paar kare to use hata do. Har gap ek range sum hai.

## Code likho

Input padho, `doubledPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:headline-blocks-printed-twice-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: aadhe ko check kiye bina saare even palindromes gin lena.

**Do centres wali condition sweep ke saath range count ban jaati hai.**
