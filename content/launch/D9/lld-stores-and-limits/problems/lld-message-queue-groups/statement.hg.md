**`Broker` class likho**, jo topics se messages readers ke groups tak pahunchati hai, fail hue messages phir se deti hai, aur jinse umeed nahi unhe alag rakh deti hai.

Diye hue hain `Message` (uska `id` aur `text`, jo kabhi nahi badalte) aur do interfaces jinhe program implement karta hai:

- `RetryRule` mein `waitAfter(tries)` hai: fail hui try number `tries` (1, 2, …) ke baad message kitne seconds rukta hai.
- `DeadBox` mein `take(topic, group, message)` hai: ise wo message milta hai jise chhod diya gaya.

`Broker(maxTries, retryRule, deadBox)`:

- `subscribe(topic, group)` group ko topic padhne deta hai. Use ab se publish hone wala har message milta hai, pehle ka koi nahi. True return karta hai, ya false jab group ye topic pehle se padhta ho.
- `publish(topic, text)` naye message ki id return karta hai. Ids is broker ke sab topics mein milakar 1, 2, 3, … hain. Jo topic koi nahi padhta wo bhi chalta hai.
- `poll(topic, group, now)`: group ke ruke hue messages mein se jinka time aa gaya, unme sabse chhoti id wala deta hai, ya kuch nahi (`null`; Python mein `None`, C++ mein `nullopt`). Naya message turant padha ja sakta hai. Message ab **bahar** hai: fail hone tak is group ko dobara nahi milta.
- `ack(topic, group, id)`: is group ke liye message ka kaam poora. True return karta hai, ya false jab message is group ke liye bahar na ho.
- `fail(topic, group, id, now)`: try fail hui. Message is group ke liye bahar na ho to false, kuch nahi hota. Warna true. `maxTries` number wali fail try ke baad wo dead box mein jaata hai, ek baar, aur kabhi wapas nahi aata. Usse pehle ki try ke baad wo phir rukta hai aur `now + waitAfter(tries)` se padha ja sakta hai.
- `pending(topic, group)`: kitne messages ruke hue ya bahar hain.

**Topic aur group ki har jodi alag hai**: ek group message ke saath jo kare, doosre ke liye kuch nahi badalta, aur do topics padhne wale group ki har topic mein apni line hai. Jo jodi kabhi subscribe nahi hui, uske liye `poll` kuch nahi deta, `ack` aur `fail` false, `pending` 0.

Python mein: `max_tries`, `wait_after`.
