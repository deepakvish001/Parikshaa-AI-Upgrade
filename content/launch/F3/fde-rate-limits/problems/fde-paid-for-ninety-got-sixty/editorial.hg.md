## Samasya

**Dhoondo ki tokens kahan khote hain, aur level ko bina kisi rounding ke rakho.**

```text
Input
1
{"size": 5, "per_minute": 60, "asks": [[0, 5], [0, 1], [1, 1], [3, 3], [4, 3]]}

Output
{"answers": [true, false, true, false, true], "sent": 9}
```

60 per minute par token ka hissa kabhi banta hi nahi, isliye purana program paas ho jaata hai. Isi wajah se saathi ke test se kuch pata nahi chala.

## Samasya samjho

- Purana program **har** ask par neeche round karta hai aur phir ghadi aage badha deta hai. Round hua hissa hamesha ke liye gaya.
- 90 per minute par, har second poochne par, use 1.5 ki jagah 1 milta hai: minute mein 60, jaisa officer ne likha.
- Token ka hissa sirf tab khona chahiye jab bucket bhari ho.

> **Note:** Customer kahe "kam" aur tumhara test kahe "sahi", to milao ki dono **kitni baar** poochte hain.

## Hal tak pahuncho

### Example 1: minute mein 20 tokens, har second poocha

Har second ek tihaai token laata hai. Purana program use har baar 0 kar deta hai, aur pehli bhari bucket ke baad kuch jaata hi nahi. Contract se second 3, 6 aur 9 par ek text jaata hai.

**Kyun ye example?** Raftaar jitni dheemi, galti utni badi.

### Brute force

Har second ko alag guzaaro aur exact fraction jodo. Sahi hai, par ek shaant raat mein tees hazaar second hote hain.

### Optimal

Token ke saathve hisson mein gino. Tab har second `per_minute` hisse judte hain, jo poora number hai, upar ki had `60 * size` hai, aur `n` texts `60 * n` ke hain. Koi rounding nahi bachti, aur har ask utne hi steps leta hai.

## Code likho

Ek `Bucket` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per ask hai aur extra space O(1) hai.

Aam galti: Floats se theek karna. Das baar 0.1 se 0.9999999999999999 banta hai, aur dasve second par paise diya hua text mana ho jaata hai.

**Chalte hue total ko kabhi round mat karo; aisi unit chuno jisme round karna hi na pade.**
