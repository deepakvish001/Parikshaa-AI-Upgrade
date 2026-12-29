`n` scenes shoot karne hain; scene `i` minute `s` se minute `e` tak chalta hai, street ke metre `x` par. **Saare scenes shoot karne ka sabse chhota total kharch batao.** Kitni camera units hire karni hain, ye tum tay karte ho.

- Ek unit ek baar me ek hi scene shoot karti hai.
- Ek scene ke baad wo baad wala scene bhi shoot kar sakti hai, agar time par pahunch jaaye: har metre chalne me 1 minute lagta hai, to scene `j` scene `i` ke baad tabhi aa sakta hai jab `e[i] + |x[i] - x[j]| <= s[j]` ho.
- Ek unit hire karne ka kharch `h` rupaye hai. Unit kisi bhi jagah se free me shuru ho sakti hai.
- Apne do scenes ke beech wo jitne metre chalti hai, har metre ka 1 rupaya lagta hai.

Function `cheapestShoot(n, h, s, e, x)` likho (Python aur C me: `cheapest_shoot`) jo ye kharch lautaye.
