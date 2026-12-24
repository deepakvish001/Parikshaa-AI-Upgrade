Ek hospital kismat se chune gaye beds ko free check-up deta hai, bed `1` se bed `n` tak. Random cheez ke naam par sirf ek token machine hai jo `1` se `m` tak ka number dikhati hai. Har bed ko barabar chance milna chahiye.

Niyam tay hai. `k` wo sabse chhota number hai jiske liye `m^k ≥ n`. Agle `k` tokens lo aur unhe base `m` ke number ki tarah padho: har digit `token - 1` hai, aur pehla token sabse bada digit hai. To value `0` se `m^k - 1` tak hoti hai.

`limit` wo sabse bada multiple of `n` hai jo `m^k` se zyada nahi. Agar `value < limit` hai, to bed `value % n + 1` chuna jaata hai. Warna `k` tokens ka poora group phenk diya jaata hai. Tab tak chalte raho jab tak `k` se kam tokens na bach jaayein.

**Saare chune gaye beds order me batao.**

Function `drawBeds(m, n, tokens)` likho (Python aur C me: `draw_beds`) jo unhe lautaye.
