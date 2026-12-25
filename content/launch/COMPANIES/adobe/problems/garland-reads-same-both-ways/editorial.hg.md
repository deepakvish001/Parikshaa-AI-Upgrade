## Samasya

**Kam se kam deletion se string ko palindrome banao, do padosi characters kabhi delete mat karo.**

```text
Input   Output
abcda   2
```

`abcda` me dono `a` moti bach sakte hain, beech me `c` ke saath. Nikaale gaye moti `b` aur `d` padosi nahi hain, to 2 kaafi hain.

## Samasya samjho

- Niyam original mala ke padosiyon ki baat karta hai, kuch moti hatne ke baad ke nahi.
- Isliye ek ke baad ek bache do moti zyada se zyada 2 jagah door hote hain.
- Pehla bacha moti 1 ya 2 number ka hai, aur aakhri bacha moti sabse aakhri ya usse ek pehle ka.

> **Note:** Aam palindrome table kitne bhi letters chhodne deti hai. Yahan wo galat hai, isliye table ko pata hona chahiye ki kaun se moti sach me bache.

## Hal tak pahuncho

### Example 1: ek extra moti wali chhoti mala

`xyzx` lo. Dono `x` match karte hain, par beech me 2 moti hain, to unme se ek ko rehna hoga. `y` rakhne par `xyx` banta hai, jo palindrome hai. Ek hi moti `z` nikalta hai. `abcd` me koi letter repeat nahi, to zyada se zyada 1 moti bachega, jiske liye 4 me se 3 nikaalne padenge: possible nahi.

**Kyun ye example?** Isse dikhta hai ki andar wale joda ke beech ka gap matter karta hai, aur kuch malaon ka koi jawab nahi.

### Brute force

Har allowed set try karo aur bache hue ko check karo. Sets ki ginti Fibonacci numbers ki tarah badhti hai, to 2000 moti kabhi try nahi ho sakte.

### Optimal

Maano `g[l][r]` sabse zyada bache moti hain jab `l` aur `r` sabse bahar ke bache moti hain. Dono ka letter same chahiye. Ya to beech me kuch nahi bachta, jiske liye `r - l <= 2` chahiye, ya agla bacha joda `i = l+1` ya `l+2` aur `j = r-1` ya `r-2` par hai. Jawab ke liye sirf chaar end jode dekho.

## Code likho

Input padho, `fewestPulls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garland-reads-same-both-ways-run]]

Time complexity O(n²) hai aur extra space O(n²) hai.

Aam galti: classic longest palindrome table chalakar length se ghata dena. Wo bina dekhe padosi moti nikaal deta hai.

**Jab deletion par niyam ho, to bache hue positions ko hi state me rakho.**
