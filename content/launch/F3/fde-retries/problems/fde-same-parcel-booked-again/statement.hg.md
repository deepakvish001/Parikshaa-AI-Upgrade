Har pickup request ke liye ek key banao, taaki dobara bheji gayi request doosra pickup book na kare.

Saree ki dukaan ka program jawab na milne par request dobara bhejta hai. Courier **key** ko pehchaane to purani booking hi wapas deta hai. Har try par nayi key se ek parcel ke chaar pickup book hue; sirf order number se order ka doosra parcel chhoot gaya.

**`booking_key(request)` likho.** Do requests ki **key tabhi aur sirf tabhi ek jaisi ho jab dono ka matlab ek hi pickup ho**: wahi `shop`, `order`, `parcel` aur `round`.

- `shop` ek code hai, jaise `S1` ya `S-1`. Alag text matlab alag dukaan.
- `order` text ya number hai. Usme kahin bhi spaces aur chhote ya bade letters se farq nahi padta: `"a-17"`, `" A-17"` aur `"A - 17"` ek hi order hain, aur `1042` aur `"1042"` bhi. Baaki sab se farq padta hai: `"0042"` aur `"42"` alag hain.
- `parcel` ek number hai. Gayab ya `null` ka matlab 1.
- `round` ginta hai ki dukaan is parcel ka pickup kitni baar chahti hai: pickup cancel hone ke baad 2. Gayab ya `null` ka matlab 1.
- Baaki fields, jaise `try`, `sent_at`, `clerk` ya `address`, se farq nahi padta.

**Key ko text mein return karo**: 1 se 64 characters, sirf `a` se `z` aur `A` se `Z` ke letters, digits aur `-`. Order isse lambe ho sakte hain aur kisi bhi script mein. Function ke aas paas ka program courier ban jaata hai.
