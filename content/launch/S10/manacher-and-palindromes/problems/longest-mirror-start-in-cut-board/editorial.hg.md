## Samasya

**Har request ke liye wo sabse lamba mirror piece dhoondo jo `l` se shuru ho aur `r` paar na kare.**

```text
Input    Output
aabaab   5
4        2
1 6      3
1 4      1
2 6
6 6
```

`aabaab` me piece `aabaa` 1 se shuru hota hai aur 6 tak fit hai. 4 tak position 1 se sirf `a` aur `aa` chalte hain, to jawab 2 hai.

## Samasya samjho

- Piece theek `l` se shuru hona chahiye.
- Wo `r` tak kahin bhi khatam ho sakta hai.
- Requests ek doosre se alag hain.

> **Note:** Lambe mirror ko `r` par kaatne se mirror nahi milta, isliye poore board ka sabse lamba kaam nahi aata.

## Hal tak pahuncho

### Example 1: ek nested word

`abacaba` aur request 1..5 lo. 1 se 7 tak ka piece mirror hai par bahut lamba hai. Patti `abaca` hai. Uska shuru `aba` mirror hai, usse lamba kuch nahi, to jawab 3 hai.

**Kyun ye example?** Lamba mirror patti ke bahar khatam hota hai, aur doosre beech wala chhota mirror jawab hai.

### Brute force

End ko `r` se neeche laao aur har piece ko uske ulte se milao. Lambe board par ek request me karib 10^10 steps lag sakte hain.

### Optimal

`l` se `e` tak ke piece ka beech `(l + e) / 2` par hai. Separator wali string me center `c` ise tab cover karta hai jab `c - d[c] ≤ 2(l - 1)`, aur tab length `c - 2(l - 1)` hai. End `r` ke andar rehta hai jab `c ≤ l - 1 + r`. To us limit tak ka sabse right center chahiye jiski left pahunch `c - d[c]` kaafi chhoti ho. Left pahunch par minimum segment tree ise dhoondta hai: left aur upar chalo jab tak kisi block me chhoti value na mile, phir right child ko pehle dekhte hue neeche utro. Akela letter hamesha chalta hai, to center milta hi hai.

## Code likho

Input padho, `mirrorStarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-mirror-start-in-cut-bo-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: l par sabse lamba palindrome lekar uski length r tak kaat dena.

**Range ke andar ka palindrome uske center se milta hai, uske siron se nahi.**
