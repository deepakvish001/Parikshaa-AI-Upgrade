Har order ke liye tay karo ki agent use akele kar sakta hai ya owner ko pehle dekhna hai. Limit **ek mill ke ek din** ke liye hai.

Limit ek order ke liye ₹25,000 thi. Agent ne ek mill se ek hi din mein ₹96,000 ki cheeni kharid li, ₹24,000 ke chaar orders se, aur kisi se poochha nahi gaya.

**`who_decides(usual, limits, orders)` likho.** Saara paisa poore paise mein hai.

- Order mein `day`, `mill`, `lines` (har ek mein `bags` aur `rate`, yaani ek bag ka daam) aur `gst`, yaani percent mein tax, hota hai. Kuch orders mein `freight` bhi hai, truck ka kiraya.
- Mill ki limit `limits[mill]` hai, ya `usual` agar mill `limits` mein nahi hai. Limit `0` ka matlab hai ki is mill ka har order owner tay karega.

Orders ko usi kram mein lo jisme wo aate hain:

1. Order ki cost hai `bags * rate` ka jod, plus freight, plus dono par tax. Tax poore paise mein round hota hai, aadha paisa upar: bina tax wale jod `x` ke liye `(2 * x * gst + 100) // 200`.
2. Isme un sab pehle ke orders ki cost jodo jo usi mill ke liye usi din **agent ne akele tay kiye**.
3. Jod limit se zyada na ho to jawab `"agent"` hai, warna `"owner"`.

**Har order ke liye `"agent"` ya `"owner"` wali list return karo.**
