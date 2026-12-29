Pata karo ki hamare gateway ki class `Bucket` customer ko kam kyun deti hai, aur use theek karo taaki wo wahi kare jo contract kehta hai.

Ek district helpline 90 texts per minute ke paise deti hai, par matdaan ke din minute mein sirf 60 gaye. Uski script gateway se **har second** poochti hai. Ek test mein minute mein ek baar poocha gaya tha, aur numbers sahi the.

Contract:

- Har customer ki ek bucket hai jisme zyada se zyada `size` tokens aate hain. Second `0` par wo bhari hai.
- Tokens **barabar raftaar se** aate hain: har 60 second mein `per_minute` tokens. 90 per minute par ye har second dedh token hai, aur aadha bhi gina jaata hai.
- Bucket bhari ho tab jo aata hai wo gaya, token ka hissa bhi.
- `take(now, n)` second `now` par `n` texts maangta hai. Bucket mein kam se kam `n` tokens hon to `n` nikaalta hai aur `True` return karta hai. Warna kuch nahi nikaalta aur `False` return karta hai.

Hazaaron asks ke baad bhi **`take` ke jawab bilkul sahi hone chahiye**.
