## Samasya

**Mean se shuru karo aur guess ko `M` baar sudharo, har baar us ek cut se jo leftovers ko sabse achha samjhata hai.**

```text
Input       Output
1           2.875000000 4.041666667 8.541666667
4 3 3 0.5
3 1 4 2
9 2 9 4
0 2 3
```

Do rounds cut 2.5 lete hain. Tab tak baarish 1 wala khet sabse kharab hai, isliye round 3 cut 1.5 par karta hai aur teen alag guess milte hain.

## Samasya samjho

- Training kheton ke leftovers aur pooche gaye kheton ke jawab ek hi rule se khisakte hain.
- Jo sawaal cut ke barabar ho, wo left side ka hai.
- Har round mein mean ka sirf ek hissa, rate, judta hai.

> **Note:** Guess kai one-cut steps ka sum hai. Milkar wo upar neeche mud sakte hain, jo koi akela cut nahi kar sakta.

## Hal tak pahuncho

### Example 1: teen khet

Baarish 1, 2, 3 aur paidawar 0, 0, 6, rate 0.5. Mean 2 hai, leftovers -2, -2, 4. Cut 2.5 kuch nahi chhodta: means -2 aur 4. Guess 1, 1, 4 ban jaata hai, aur agle leftovers -1, -1, 2 hain.

**Kyun ye example?** Rate 0.5 par leftovers ka theek aadha bachta hai, jise jaanchna aasaan hai.

### Brute force

Har cut try karo aur dono sides dobara jodo. 20,000 khet aur 1,000 rounds par ye lagbhag 400 billion steps hain.

### Optimal

Baarish se ek baar sort karo. Har round mein leftovers ka running sum har cut ke liye left ka sum deta hai, aur total minus wahi right ka sum hai. Bache squares yani saare squares ka sum minus har side ke sum ka square uski ginti se divide karke. Sirf wahan dekho jahan baarish badalti hai, best ke kaafi paas wala pehla cut lo, aur dono sides ko rate guna unke mean se khiskao.

## Code likho

Input padho, `fit_leftovers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + M (n + q)) hai aur extra space O(n + q) hai.

Aam galti: Leftovers se poora mean ghatana par jawab mein sirf hissa jodna. Training ka guess aur asli guess ek hi function hona chahiye.

**Jo bacha hai use fit karo, thoda jodo, phir dekho.**
