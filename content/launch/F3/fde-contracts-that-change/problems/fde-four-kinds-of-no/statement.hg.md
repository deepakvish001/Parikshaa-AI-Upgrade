API ka jawab padho aur uske error ko, wo kisi bhi roop mein ho, ek hi roop mein badlo.

Ek patthar ki khadaan railway ki API se khaali wagon maangti hai. Uske peeche chaar purane program apne apne tareeke se "na" kehte hain, aur clerk ko sirf "Something went wrong" dikhta hai.

**`read_error(status, body)` likho.** `status` HTTP status hai, `body` jawab ka text.

Body JSON **object** ho to inme se jo pehla fit ho wahi faisla karta hai, **status chahe jo ho**, 200 bhi:

1. `error` ek object hai: `code` aur `message` uske `code` aur uske `message` hain.
2. `errors` list hai jisme kam se kam ek item hai: `code` `CHECK_FIELDS` hai. `message` har item ka `field: reason` hai, order mein, `; ` se juda hua.
3. `error` usable text hai: wahi message hai, aur code nahi hai.
4. `ok` `false` hai: `code` `REFUSED` hai aur `message` uska `reason` hai.

Koi fit na ho, ya body kuch aur ho (HTML page, khaali text, JSON list), to 200 se 299 tak ka status error nahi hai. Baaki har status error hai, bina code aur bina message ke. Isliye sirf `"error": null` ya `"errors": []` hona error nahi hai.

**Usable** text mein space ke alawa bhi kuch hota hai. Use badlo mat. `code` ke liye aisa text na ho to `HTTP_` aur status likho, jaise `HTTP_502`. `message` ke liye na ho to `no message given` likho.

**Jawab error nahi hai to `None` return karo, warna ek dict** jisme `code`, `message` aur `again` hain. `again` `true` hai jab status `429`, `502`, `503` ya `504` ho.
