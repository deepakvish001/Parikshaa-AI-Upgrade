**`people_here(records)` likho**: ek address ke records ko name aur janm ke saal se alag alag logon mein baanto.

Opticians ke system ne ek hi phone aur address wale sabko ek card par daal diya. Par poora parivaar ek hi phone number deta hai, aur ek pote ko uski daadi ka chashma mil gaya. Pote ka naam aksar dada ka hi hota hai, aur saal aksar likha nahi hota.

`records` mein **ek address** ke saare records hain, sab mein phone same hai. Record ek dict hai jisme `id`, `name` (text) aur `born` (saal, ya `None` jab kisi ne nahi likha) hain.

Do names same hain agar chhote letters mein, kinaaron ke spaces hatakar aur kai spaces ko ek karke wo barabar hon. Har name ke liye:

- Same saal ek insaan hai; alag saal alag log hain.
- Is name ke **kisi** record mein saal nahi hai: wo sab ek insaan hain.
- Theek **ek** saal pata hai: bina saal wale records usi insaan ke hain.
- **Do ya zyada** saal pata hain: bina saal wala har record `ask` mein jaata hai.

**`{"people": […], "ask": […]}` return karo**: `people` mein har insaan ke liye ids ki ek list hai, `ask` ids ki list hai. Kram koi bhi ho.
