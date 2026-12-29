Ek district ki helpline hamare gateway se texts bhejti hai. Officer likhte hain: "Hum 90 texts per minute ke paise dete hain, par matdaan ke din minute mein sirf 60 jaate hain. Pichhle hafte aapke saathi ne test kiya tha: unhone minute mein ek baar poocha, aur numbers sahi the." Helpline ki script gateway se **har second** poochti hai.

Contract mein gateway aise likha hai:

- Har customer ki ek bucket hai jisme zyada se zyada `size` tokens aate hain. Second `0` par wo bhari hai.
- Tokens **barabar raftaar se** aate hain: har 60 second mein `per_minute` tokens. 90 per minute par ye har second dedh token hai, aur aadha bhi gina jaata hai.
- Bucket bhari ho tab jo aata hai wo gaya, token ka hissa bhi.
- `take(now, n)` second `now` par `n` texts maangta hai. Bucket mein kam se kam `n` tokens hon to `n` nikaalta hai aur `True` return karta hai. Warna kuch nahi nikaalta aur `False` return karta hai.

Neeche ki class `Bucket` gateway ka program hai. **Pata karo ki wo customer ko kam kyun deti hai, aur use theek karo** taaki wo wahi kare jo contract kehta hai. Hazaaron asks ke baad bhi jawab bilkul sahi hone chahiye.
