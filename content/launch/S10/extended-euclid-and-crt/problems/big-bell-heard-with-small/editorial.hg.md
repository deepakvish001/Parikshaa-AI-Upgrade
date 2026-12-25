## Samasya

**Range me wo badi chotein gino jinke zyada se zyada w minute paas chhoti chot hai.**

```text
Input             Output
1                 3
4 1 6 2 1 12 32
```

13, 21 aur 25 wali chot chhoti chot se ek minute door hai. 17 aur 29 wali teen minute door hain, to wo nahi ginti.

## Samasya samjho

- `a` aur `b` wo remainders hain jo tay karte hain ki har ghanti kab bajegi.
- `w` sabse bada allowed gap hai, dono taraf.
- Har badi chot zyada se zyada ek baar ginti hai.

> **Note:** `w` chhota hai, par `R` bahut bada. Yahi ishara hai ki time par nahi, gap par loop lagao.

## Hal tak pahuncho

### Example 1: periods 6 aur 10

Badi chotein 6i + 1 par, chhoti 10j + 4 par aur w = 1 lo. Gap e ke liye t = 1 mod 6 aur t = 4 + e mod 10 chahiye. Dono period even hain, to 4 + e odd hona chahiye: e = -1 ya e = 1. e = -1 par t = 3 mod 10 se t = 13 mod 30 milta hai. e = 1 par t = 5 mod 10 se t = 25 mod 30 milta hai. 0 se 60 me ye 13, 43, 25, 55 hain: chaar chotein.

**Kyun ye example?** Teen me se ek gap impossible hai, isse dikhta hai ki gcd wala test kyun chahiye.

### Brute force

Har badi chot par jaakar paas ki chhoti chot dhundho. p = 1 aur R lagbhag 10^15 ho to ye bahut zyada kaam hai.

### Optimal

Agar `2w + 1 ≥ q` hai, to har minute kisi chhoti chot ke paas hai, to saari badi chotein gino. Nahi to gaps `-w..w` `q` ke alag remainders dete hain, isliye unke solutions kabhi overlap nahi karte. Har gap ke liye check karo ki `gcd(p, q)` difference ko divide kare, modular inverse se pehla `t` nikaalo, aur range me `lcm(p, q)` step wale terms gino.

## Code likho

Input padho, `heardTogether` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:big-bell-heard-with-small-run]]

Time complexity O(w · log) per case hai aur extra space O(1) hai.

Aam galti: window poore chhote period ko dhak le tab bhi saare gap jodna, jisse ek chot do baar gin jaati hai.

**Jab ek shart me thodi hi dheel ho, to har offset try karke exact solve karo.**
