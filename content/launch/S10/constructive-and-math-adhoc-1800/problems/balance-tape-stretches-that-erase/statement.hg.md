Mandi ka ek tarazu ek tape chhaapta hai: baayaan palda neeche jaaye to `L`, daayaan jaaye to `R`. Tape ek string `s` hai.

Inspector kehta hai ki kuch patterns ka koi matlab nahi. Kisi bhi string par tum jitni baar chaaho ye kar sakte ho:

- kahin bhi `LL` ya `RR` mitao ya daalo;
- kahin bhi `LR` wala block lagataar `m` baar likha hua mitao ya daalo.

**Stretch** tape ke padosi letters ka ek non-empty tukda hai. Wo **erasable** hai agar in chaalon se wo khaali string ban sakta hai.

**`s` ke erasable stretches gino.** Alag jagah ke stretches alag gine jaate hain, chahe wo same padhe jaayein.

Function `countErasable(s, m)` likho (Python aur C me: `count_erasable`).
