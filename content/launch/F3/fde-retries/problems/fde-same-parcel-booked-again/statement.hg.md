Ek saree ki dukaan ka counter program jawab na milne par pickup request dobara bhejta hai. Courier ki API madad karti hai: har request ke saath ek **key** jaati hai, aur jo key courier pehle dekh chuka ho us par nayi booking nahi, purani hi wapas milti hai. Pehla version har try par nayi key banata tha, isliye dukaan ne ek parcel ke chaar pickup ke paise diye. Doosra version sirf order number leta tha, aur tab order ka doosra parcel kabhi uthaya hi nahi gaya.

**`booking_key(request)` likho**, jo key ko text mein return kare. Do requests ki **key tabhi aur sirf tabhi ek jaisi ho jab dono ka matlab ek hi pickup ho**: wahi `shop`, `order`, `parcel` aur `round`.

- `shop` ek code hai, jaise `S1` ya `S-1`. Alag text matlab alag dukaan.
- `order` haath se type hota hai ya web shop se aata hai. Wo text ya number hai. Usme kahin bhi spaces aur chhote ya bade letters se farq nahi padta: `"a-17"`, `" A-17"` aur `"A - 17"` ek hi order hain, aur `1042` aur `"1042"` bhi. Baaki sab se farq padta hai: `"0042"` aur `"42"` alag hain.
- `parcel` ek number hai, un orders ke liye jinme kai parcel hon. Gayab ya `null` ka matlab 1.
- `round` ginta hai ki dukaan is parcel ka pickup kitni baar chahti hai. Pickup cancel hone ke baad clerk "New pickup" dabata hai aur `round` 2 ho jaata hai. Gayab ya `null` ka matlab 1.
- Baaki saare fields, jaise `try`, `sent_at`, `clerk` ya `address`, ye nahi batate ki kaunsa pickup hai.

Courier sirf 1 se 64 characters ki key leta hai, jo `a` se `z` aur `A` se `Z` ke letters, digits aur `-` se bani ho. Order isse lambe ho sakte hain aur kisi bhi script mein. Function ke aas paas ka program courier ban jaata hai.
