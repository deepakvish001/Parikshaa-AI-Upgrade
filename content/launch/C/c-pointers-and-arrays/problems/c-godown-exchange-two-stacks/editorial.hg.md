## Samasya

**Alag length ke do blocks array mein wahin ke wahin jagah kaise badalte hain?**

```text
Input           Output
7 1             6 3 4 5 1 2 7
1 2 3 4 5 6 7
1 2 6 1
```

Hisse `1 2 3 4 5 6` mein lot A `1 2`, beech `3 4 5` aur lot B `6` hai. Wo `6 3 4 5 1 2` ban jaata hai, aur crate 7 hisse ke bahar hai.

## Samasya samjho

- Dono lots ki length alag ho sakti hai, isliye crate se crate swap kaafi nahi.
- Beech wale crates apna order rakhte hain par left ya right khisak sakte hain.

> **Note:** A se B ke end tak ke hisse ke bahar kuch nahi badalta.

## Hal tak pahuncho

### Example 1: ek lamba aur ek chhota lot

`1 2 3 4 5` lo jisme A = `1 2 3`, beech `4` aur B = `5` hai. Sab ulto: `5 4 3 2 1`. Pehla ek crate `5` B hai. Beech ka `4` ek hi crate hai. Aakhri teen `3 2 1` ulto to `1 2 3`. Row `5 4 1 2 3` hai.

**Kyun ye example?** poore hisse ko ulta karne se parts apni jagah aa gaye; chhote reversals sirf unhe seedha karte hain.

### Brute force

Lot B ko ek ek crate karke aage lao, beech ka sab khiskate hue, aur A ke saath bhi yahi karo. Pachaas hazaar crates ke lots par ye hazaaron million steps leta hai.

### Optimal

`end = b + y` lo aur `mid = b - a - x` lots ke beech ke crates ki ginti hai; ek hi array ke do pointers ghatane se elements ki ginti milti hai. `a` se `end` tak ulto. Ab parts B, beech, A ke order mein hain, har ek ulta. Pehle `y` crates ulto, phir agle `mid`, phir wahan se `end` tak. Har crate zyada se zyada do baar swap hota hai.

## Code likho

Input padho, `exchange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: sirf dono lots ulta karna aur beech wala hissa ulta chhod dena.

**Pehle poora ulto, phir parts ulto, aur kisi bhi size ke blocks jagah badal lete hain.**
