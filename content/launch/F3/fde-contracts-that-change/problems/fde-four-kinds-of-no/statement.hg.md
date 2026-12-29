Ek patthar ki khadaan railway ki API se khaali wagon maangti hai. API ke peeche alag alag saal ke chaar program hain, aur har ek apne hi tareeke se "na" kehta hai. Khadaan ke clerk ko sirf "Something went wrong" dikhta hai, tab bhi jab railway ne saaf likha hota hai ki kya karna hai.

**`read_error(status, body)` likho.** `status` HTTP status hai, `body` jawab ka text. Jawab error nahi hai to `None` return karo. Warna ek hi roop return karo: dict jisme `code`, `message` aur `again` hain.

Body JSON **object** ho to inme se jo pehla fit ho wahi faisla karta hai, **status chahe jo ho** (ek purana program status 200 ke saath na kehta hai):

1. `error` ek object hai: `code` aur `message` uske `code` aur uske `message` hain.
2. `errors` list hai jisme kam se kam ek item hai: `code` `CHECK_FIELDS` hai. `message` har item ka `field: reason` hai, order mein, `; ` se juda hua.
3. `error` usable text hai: wahi message hai, aur code nahi hai.
4. `ok` `false` hai: `code` `REFUSED` hai aur `message` uska `reason` hai.

Koi fit na ho, ya body kuch aur ho (HTML page, khaali text, JSON list), to 200 se 299 tak ka status error nahi hai. Baaki har status error hai, bina code aur bina message ke.

**Usable** text wo hai jisme space ke alawa bhi kuch ho. Jahan `code` ke liye usable text nahi hai, wahan `HTTP_` aur status likho, jaise `HTTP_502`. Jahan `message` ke liye nahi hai, wahan `no message given` likho. Usable text ko badlo mat.

`again` `true` hai jab status `429`, `502`, `503` ya `504` ho: tab baad mein try karna theek hai.

Achhe jawabon mein aksar `"error": null` ya `"errors": []` hota hai. Wo error nahi hai.
