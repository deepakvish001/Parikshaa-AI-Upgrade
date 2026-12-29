Ek recruitment desk ka AI har candidate ke liye client ko paanch line ka note likhta hai. Desk ke head Zubin kuch notes ko sawaalon ki ek sheet ke saath padhte hain. "Baatein sach hain? Note chhota hai? Notice period likha hai? Aur agar us mein likha ho ki uski umar kya hai ya shaadi hui hai ya nahi, to main points kaatta hoon, hamesha." Unhe har note ke liye 0 se 100 tak ek mark chahiye.

**`note_score(rubric, marks, faults)` likho.** `rubric` ek dict hai jisme:

- `lines`: dicts ki list jisme `id`, `weight` (1 ya zyada), `out_of` (is line ka sabse bada mark) aur `must` (`True` ya `False`) hain.
- `faults`: fault ke naam se un points tak ka dict jo wo kaatta hai.
- `cap`: jo note kisi `must` line mein fail ho, uska sabse bada score.

`marks` line ki id ke liye mark deta hai, 0 se `out_of` tak poora number, ya text `"na"`: ye sawaal is candidate par lagta hi nahi. `faults` un faults ki list hai jo Zubin ne is note mein dekhe.

1. Agar kisi line ka mark nahi hai (uski id `marks` mein nahi, ya mark `None` hai), to note score nahi ho sakta. `{"score": None, "unmarked": [ids]}` return karo, aisi saari ids `lines` ke kram mein. `0` bhi ek mark hai.
2. `"na"` wali lines ko unke weights ke saath chhod do. Koi line na bache to score `None` aur khaali `unmarked` return karo.
3. Bachi hui har line apne weight ka `mark / out_of` hissa kamaati hai. Score bache hue weight mein se kamaaya hua weight hai, percent mein.
4. List ke har fault ke points kaato. Fault **ek baar** ginta hai, chahe list mein do baar ho.
5. Agar kisi `must` line ka mark `0` hai, to score zyada se zyada `cap` hai.
6. Score `0` se neeche kabhi nahi jaata. Ab jaakar poore number mein round karo; aadha upar jaata hai.

`{"score": …, "unmarked": []}` return karo.
