## Samasya

**Zeros aur ones ki balanced string banao jisme theek k alag palindromes hon, ya batao ki ye nahi ho sakta.**

```text
Input   Output
5       0011
4 4     -1
4 3     0110010110
10 8    0010110011
10 9    001110010110
12 11
```

`0011` me 4 mirror words hain. 4 balanced pawns ki har line me 4 hote hain, isliye ginti 3 ko -1 milta hai.

## Samasya samjho

- Mirror word ek hi baar ginta hai, kahin bhi aaye.
- Dono colours theek `n / 2` baar aate hain.
- Kuch orders ka jawab -1 hai.

> **Note:** Ant me ek pawn jodne se zyada se zyada ek naya mirror word banta hai, isliye `k` zyada se zyada `n` hai.

## Hal tak pahuncho

### Example 1: n = 16 aur k = 13

`p + q = 7` chahiye. Baaki 9 pawns hain: `001011001`, jisme 5 zeros aur 4 ones hain. Isliye aage ek one zyada chahiye: `p = 3`, `q = 4`. Line `0001111001011001` hai. Usme 8 zeros aur 13 mirror words hain.

**Kyun ye example?** Isse dikhta hai ki kata hua block do runs ka antar kaise tay karta hai.

### Brute force

Har pawn ke liye dono colours try karo. Ye karib 20 pawns tak chalta hai, aur pattern dikhane ka auzaar yahi hai.

### Optimal

Search dikhati hai ki 9 ya zyada pawns ki line me kam se kam 8 mirror words hote hain, aur `001011` dohrane se 8 hi rehte hain. `0^p 1^q` aur phir block wali line me `p + q + 6` hote hain: runs, aur `010`, `101`, `1001`, `0110`, aur do aage ke hisse ke around. `p - q` ko aakhri kate hue block ke colours se chuno. Phir search se milao. `k = n` sirf do runs hai. `k = 10` ka aage wala `0011` block se jud jaata hai jab `n` modulo 6 me 4 ho, to doosra pattern lo. `k = 9` ke liye har lambai ke sirf kuch dozen words hain. Wo `n` ke saath dohrate hain, aur 24 se koi bhi balanced nahi hota jab 6 `n` ko divide kare.

## Code likho

Input padho, `pawnRow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pawn-row-with-k-mirror-words-run]]

Time complexity O(n) for each order hai aur extra space O(n) hai.

Aam galti: chhote `k` par general niyam ko search se milaye bina maan lena.

**Chhoti search se pattern bhi dhoondho aur uske exceptions bhi.**
