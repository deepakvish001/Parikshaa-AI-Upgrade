Ek circuit breaker banao: wo band pade courier ko calls rokta hai, aur baad mein ek call se dekhta hai ki wo wapas aaya ya nahi.

Supermarket ke counter courier se delivery ka price poochte hain. Courier band ho to har call aadhe minute bekaar mein rukti hai, aur lines khadi reh jaati hain.

**Class `Breaker(limit, rest)` likho.** Program uske do methods usi kram mein call karta hai jisme cheezein hoti hain; `now` seconds mein time hai aur kabhi peeche nahi jaata.

- `ask(now, call)`: ek counter call number `call` karna chahta hai. **Jaane dena ho to `True` return karo, mana karna ho to `False`.** Har call ek hi baar poochti hai.
- `result(now, call, status)`: jis call ko jaane diya tha wo khatam hui.

`status` `0` (time out) ya `500` aur usse upar **failure** hai. Baaki har status **achha** hai, `404` ya `429` bhi.

1. **Closed**, shuru ki state: har call jaati hai. Lagataar `limit` failures ke baad, results ke kram mein gine hue, breaker open ho jaata hai. Achha result ginti ko wapas 0 kar deta hai.
2. **Open**: har call mana hoti hai, jab tak open hone ke pal se `rest` second na ho jaayein.
3. **Half-open**: uske baad (`now` us pal mein `rest` jodne par, ya baad mein) jo agli call poochti hai wo **trial call** ki tarah jaati hai. Uska result aane tak baaki sab mana. Wo achhi ho to breaker closed ho jaata hai aur ginti 0 se shuru hoti hai. Wo failure ho to breaker phir open, us pal se `rest` second ke liye.

**Der se aaye results.** Result apni call ke jaane ke kaafi baad aa sakta hai. Agar call

- breaker ke pichhli baar open hone ke **baad** gayi thi, ya breaker kabhi open hua hi nahi, to result gina jaata hai, upar ke rules se;
- breaker ke pichhli baar open hone se **pehle** gayi thi, to result chhod do, achha ho ya bura, har state mein.
