## Samasya

**Placement a ko jodi wale ulte steps se sabse kam moves me placement b banao, aur plan print karo.**

```text
Input   Output
6 3     2 1
5 5 1   2 1 2
1 1 3
```

Sorted starts 1, 5, 5 aur sorted targets 1, 1, 3 hain. Yahan shift 1 hai: targets 1, 3 aur 7 ban jaate hain, jahan 7 ek chakkar ke baad spot 1 hai. Chaalein 0, -2 aur +2 hain.

## Samasya samjho

- Ek move hamesha do alag diye leti hai, to akela diya kabhi nahi hil sakta.
- Sirf har spot par aakhri ginti matter karti hai.
- Moves ki ginti 2^31 se bahut upar ja sakti hai.

> **Note:** `s` steps wali line `s` moves ginti hai.

## Hal tak pahuncho

### Example 1: do diye jo dono aage jaate lagte hain

10 spots par 9 par rakhe do diyon ko 1 aur 7 pahunchna hai. Jod 18 aur 8 me 10 ka farak hai, to ho sakta hai. Ek diya +2 chal kar spot 1 par, doosra -2 chal kar spot 7 par.

**Kyun ye example?** Spot 0 se ghoomne par seedha jod 10 se badal jaata hai, aur sirf modulo 10 wala jod bachta hai.

### Brute force

Saari placements par breadth first search karo. `n` ek billion tak ho to ye namumkin hai.

### Optimal

Move 1 jodti aur 1 ghataati hai, to spots ka jod modulo `n` fixed hai. Circle ko kholo. Saare diyon ki chaalon ka jod zero hona chahiye. Sorted diye bina ek doosre ko paar kiye sorted targets par jaate hain, shift `k` se ghooma kar, aur `k` ka har step total chaal me `n` jodta hai. To `k = (sum a - sum b) / n`, yahi ek choice hai. Absolute chaalon ke total ka aadha moves ki ginti hai. Do pointers se walkers jodo, `m` se kam lines lagti hain.

## Code likho

Input padho, `diyaMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:temple-tank-diyas-opposite-ste-run]]

Time complexity O(m log m) hai aur extra space O(m) hai.

Aam galti: sabse chhoti total chaal wala shift chunna. Usme clockwise aur anticlockwise steps barabar nahi hote, to moves ka koi plan wo nahi bana sakta.

**Invariant sirf namumkin hona nahi batata, wo construction ki akeli free choice bhi tay kar sakta hai.**
