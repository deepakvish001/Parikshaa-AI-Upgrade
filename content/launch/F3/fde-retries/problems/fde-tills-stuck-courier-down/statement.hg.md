Ek supermarket mein baarah counter hain, aur har ek courier se delivery ka price poochta hai. Courier band ho to har call aadhe minute bekaar mein rukti hai, aur baarah lines khadi reh jaati hain. Dukaan ko isse achha hai ki turant kahe "price baad mein". Isliye ab saare counter courier ke aage ek hi **circuit breaker** share karte hain: calls lagataar fail hon to wo unhe kuch der rokta hai, aur phir sambhal kar dekhta hai ki courier wapas aaya ya nahi.

Uski teen states ke naam bijli ke switch wale hain, jisme current sirf closed hone par chalta hai: **closed** = calls jaati hain, **open** = koi call nahi jaati, **half-open** = ek trial call jaati hai.

**Class `Breaker(limit, rest)` likho**, do methods ke saath. Aas paas ka program unhe usi kram mein call karta hai jisme cheezein hoti hain; `now` seconds mein time hai aur kabhi peeche nahi jaata.

- `ask(now, call)`: ek counter call number `call` karna chahta hai. Jaane dena ho to `True` return karo, mana karna ho to `False`. Har call ek hi baar poochti hai.
- `result(now, call, status)`: jis call ko jaane diya tha wo khatam hui.

`status` `0` (time out) ya `500` aur usse upar **failure** hai. Baaki har status **achha** hai, `404` ya `429` bhi: courier wahan hai aur jawab de raha hai.

1. **Closed**, shuru ki state: har call jaati hai. Lagataar `limit` failures ke baad, results ke kram mein gine hue, breaker open ho jaata hai. Achha result ginti ko wapas 0 kar deta hai.
2. **Open**: har call mana hoti hai, jab tak open hone ke pal se `rest` second na ho jaayein.
3. **Half-open**: uske baad (`now` us pal mein `rest` jodne par, ya baad mein) jo agli call poochti hai use **trial call** ki tarah jaane diya jaata hai. Uska result aane tak baaki sab mana. Wo achhi ho to breaker closed ho jaata hai aur ginti 0 se shuru hoti hai. Wo failure ho to breaker phir open, us pal se `rest` second ke liye.

**Der se aaye results.** Calls mein time lagta hai, isliye result apni call ke jaane ke kaafi baad aa sakta hai. Us pal ko breaker ke pichhli baar open hone se milao:

- call uske **baad** gayi thi, ya breaker kabhi open hua hi nahi: result gina jaata hai, upar ke rules se;
- call usse **pehle** gayi thi: result purani khabar hai. Use chhod do, achha ho ya bura, har state mein.
