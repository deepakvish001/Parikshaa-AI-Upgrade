Buyer portal par "I want to see this flat" bharta hai, aur portal wo enquiry builder ke sales system ko deta hai. Builder ka manager naraaz hai: pichhle hafte ki 40 enquiries uski team tak pahunchi hi nahi. Portal ke log mein sab ke aage `200` likha hai.

**`read_reply(status, body)` likho**, ek enquiry ke jawab ke liye. `{"saved": number}` return karo, jismein builder ka diya hua enquiry number ho, ya `{"problem": text}`. Ye niyam kram se dekho; jo pehla lage wahi faisla karta hai:

1. `status` `200` nahi hai: problem hai `HTTP 503`, asli status ke saath. Body kuch bhi ho sakti hai.
2. `200` ke saath body hamesha JSON object hai. Builder ne enquiry mana kar di agar uska `success` `false` hai, ya text `"false"` hai chhote ya bade letters mein, **ya** `errors` aisi list hai jismein kuch hai. Problem har error ka `message` hai, kram se, `"; "` se juda hua. List mein koi error na ho, ya list hi na ho, to problem hai `refused without a reason`.
3. `enquiry_id` nahi hai ya `null` hai: problem hai `no enquiry number`.
4. Warna enquiry save ho gayi, number `enquiry_id` mein hai. `0` bhi baaki numbers jaisa hi number hai.

`success` aur `errors` dono gaayab ho sakte hain: builder ke purane office inhe nahi bhejte. Sahi jawab mein bhi `errors` `null` ya khaali list ho sakta hai.
