Lalji & Sons ne apne purchase agent ko ₹25,000 ki limit tak akele order karne diya. Usse upar owner ko pehle dekhna hai. Ek hafte mein agent ne ek hi mill se ₹96,000 ki cheeni kharid li, aur kisi se poochha nahi gaya: usne ek hi din mein ₹24,000 ke chaar order kiye the. Use kisi ne chaalaaki karne ko nahi kaha tha. Store ko cheeni chahiye thi, aur chhote order nikal jaate the.

Isliye ab limit **ek mill ke ek din** ke liye hai.

**`who_decides(usual, limits, orders)` likho.** Ye har order ke liye `"agent"` ya `"owner"` wali list return karta hai. Saara paisa poore paise mein hai.

- Order mein `day`, `mill`, `lines` (har ek mein `bags` aur `rate`, yaani ek bag ka daam) aur `gst`, yaani percent mein tax, hota hai. Kuch orders mein `freight` bhi hai, truck ka kiraya.
- Uski cost hai `bags * rate` ka jod, plus freight, plus dono par tax. Tax ko poore paise mein round karo, aadha paisa upar: bina tax wale jod `x` ke liye `(2 * x * gst + 100) // 200`.
- Mill ki limit `limits[mill]` hai. Jo mill `limits` mein nahi hai uski limit `usual` hai. Limit `0` ka matlab hai ki is mill ka har order owner tay karega.

Orders ko usi kram mein lo jisme wo aate hain. Is order ki cost mein un sab orders ki cost jodo jo usi mill ke liye usi din **agent ne akele tay kiye**. Jod limit se zyada na ho to jawab `"agent"` hai, warna `"owner"`. Jo order owner ne tay kiya wo agent ki limit nahi khaata: use ek insaan dekh chuka hai.
