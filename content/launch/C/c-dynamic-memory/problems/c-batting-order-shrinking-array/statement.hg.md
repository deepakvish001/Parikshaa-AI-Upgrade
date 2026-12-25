Ek cricket coach batting order ko jersey numbers ki list ki tarah memory mein rakhta hai. Players jude aur hate, to list ko badhna bhi hai aur memory wapas bhi karni hai.

**`struct Order { int *a; int n; int cap; }` ke functions likho.** Positions 0 se shuru hoti hain.

- `int order_insert(struct Order *o, int pos, int v)` `v` ko `pos` par daalta hai; aage ke numbers ek step peeche khisakte hain. `pos < 0` ya `pos > n` ho to 0 return karo aur kuch mat badlo, warna 1. Daalne se pehle block bhara ho (`n == cap`) to capacity 0 thi to 2 ho jaati hai, warna do guni.
- `int order_remove(struct Order *o, int pos)` `pos` wala number hataata hai; baaki aage aa jaate hain. Aisi position na ho to 0, warna 1. Hataane ke baad: `n` 0 ho to block free karo aur `cap` 0 karo. Warna `n <= cap / 4` ho to `cap` aadha karo.
- `void order_free(struct Order *o)` sab free karta hai.

Memory sirf `xmalloc`, `xcalloc`, `xrealloc` aur `xfree` se lo aur lautao. Ye tumhare pakde hue blocks ginte hain, aur `main` wo count print karta hai. `xrealloc` se kabhi size 0 mat maango.
