## Samasya

**Headlines ke wo pairs gino jinka juda hua text kisi string ko do baar likhna hai.**

```text
Input     Output
4         2
tea
xteax
dog
ooteaoo
```

`tea`, `xteax` aur `ooteaoo` ke beech me baitha hai, aur dono taraf same letters hain. To do pairs hain, aur `dog` kisi se nahi judta.

## Samasya samjho

- Pair list ki do alag jagah hai, chahe text same ho.
- Jude hue text ki length even ho aur dono aadhe hisse barabar.
- Pair ke andar ka order jawab nahi badalta.

> **Note:** Jawab karib 5 billion tak jaa sakta hai, to 64-bit lo.

## Hal tak pahuncho

### Example 1: ek lamba word, do chhote

`abcab`, `c` aur `bca` lo. `abcab` ke shuru aur aakhir me `ab` hai, aur beech me `c`. To `abcab` aur `c` se `abcabc` banta hai, jo stutter hai. Aur koi barabar sire nahi hain, to `bca` akela rehta hai.

**Kyun ye example?** Isse dikhta hai ki partner sirf wahi ho sakta hai jo barabar siron ke beech bachta hai.

### Brute force

Har pair jodo aur aadhe hisse milao. 100000 headlines par ye 5 billion jod hain.

### Optimal

Dono words ki length barabar ho to jod tabhi stutter hai jab wo same hon. To same texts gino. Agar `w`, `v` se lamba hai, to jod `wv` ko aadha karo. Pehla aadha `w` ke andar khatam hota hai, aur dono aadhe letter-letter milane par `w = B v B` nikalta hai. Tab `v w` bhi `vB` do baar hai, to order se farak nahi padta. Har word ke liye har `k` try karo jahan `2k` uski length se kam ho. Pehle aur aakhri `k` letters hash se milao, phir beech ke barabar headlines ki ginti jodo. Saare words milakar checks total length ke aadhe se zyada nahi.

## Code likho

Input padho, `countStutters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-headlines-that-glue-into-s-run]]

Time complexity O(total length) hai aur extra space O(total length) hai.

Aam galti: har `k` par beech ki nayi string kaatna, jisse letters baar baar copy hote hain. Uska hash prefix hashes se nikaalo.

**"Kaun sa partner fit hoga" ko "partner ka text exact kya hona chahiye" me badlo, phir dhoondho.**
