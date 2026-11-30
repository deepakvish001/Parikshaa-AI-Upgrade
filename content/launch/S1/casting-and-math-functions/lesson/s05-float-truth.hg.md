`double` number ko binary me rakhta hai, aur zyaadatar dashamlav bhinn, jaise 0.1, ka binary me koi bilkul sahi roop nahi hota, jaise 1/3 ka dashamlav me nahi (0.3333…). Isliye computer sabse paas ki value rakhta hai:

```text
0.1 + 0.2  →  0.30000000000000004
```

Java ise apne aap chhaapti hai; C++ `setprecision(17)` ke saath dikhata hai. Isse teen niyam nikalte hain:

1. **Doubles ko kabhi `==` se mat milao.** `0.1 + 0.2 == 0.3` false hai. (Jab `if` seekhoge, chhoti tolerance se milaana.)
2. **Ginti ya paise doubles me mat rakho.** Poore numbers use karo: rupaye, ya paise poore numbers me.
3. **Rounding ki jagah par bilkul 5 par khatam hone wali values chhapne se bacho.** Jaise 2.675 ko 2 decimal me chhapne par C++ me `2.67` aur Java me `2.68` aata hai, kyunki rakhi value thodi si alag hai aur dono bhashayein use alag round karti hain. Negative aadhe ki rounding bhi alag hai: C++ `round(-2.5)` -3 hai, Java `Math.round(-2.5)` -2.

> **Note:** Zyaadatar "2 decimal me chhapo" sawaal aise bane hote hain ki ye kabhi farq na daale. Agar aapke apne tests me do bhashayein alag jawab dein, to pehle "floating point" socho.
