Roll number `n` numbers ki list hai. **Har ek ke liye unhi numbers ka dictionary order me agla order nikaalo.** Do orders ko left se milao: jis pehli jagah wo alag hon, chhote number wala pehle. `1 2 3` ke orders `1 2 3`, `1 3 2`, `2 1 3`, `2 3 1`, `3 1 2`, `3 2 1` hain. Yaani `2 3 1` ke baad `3 1 2`.

Numbers repeat ho sakte hain, aur har order ek hi baar ginta hai: `1 1 2` ke orders `1 1 2`, `1 2 1`, `2 1 1` hain.

Roll number **aakhri** order ho to **sabse chhote** par wapas jao, yaani numbers badhte order me.

**`next` aur agla order print karo, ya `wrapped` aur sabse chhota order.**

`nextOrder(a)` function likho (Python aur C me: `next_order`) jo `a` ko usi jagah agle order me badle aur true de, ya `a` aakhri order ho to use sabse chhote me badle aur false de. Saare orders mat banao: `70000` numbers ho sakte hain.
