**`HideWord` aur `KeepFirst` steps likho aur `Pipeline` dobara likho**, taaki text kisi bhi steps se guzar sake, unke number ke order mein.

Starter ka `Pipeline` ek hostel ke notice saaf karta hai: `secret` word ko chhupata hai, phir pehle 8 words rakhta hai. Dono `run` ke andar ek ke baad ek likhe hain, isliye koi step na jud sakta hai na hat sakta hai.

`Step` interface diya hua hai: `order()` step ka number hai, jo kabhi nahi badalta, aur `apply(text)` badla hua text deta hai. Text matlab words, jinke beech ek ek space hai.

- `HideWord(order, word)`: jo bhi word `word` ke barabar hai wo utne `*` ban jaata hai jitne usme characters hain. `pin` se `pin` chhupta hai, `pins` nahi.
- `KeepFirst(order, limit)`: pehle `limit` words rakhta hai. Chhota text waisa hi rehta hai.
- `Pipeline()` **bina steps ke** shuru hota hai aur uske chaar methods hain:
  - `addStep(step)` ek step jodta hai.
  - `run(text)` text ko saare steps se guzaarta hai, sabse chhote number se sabse bade tak, aur result deta hai. **Same number wale steps usi order mein chalte hain jisme wo jude the.** Steps na hon to text waisa hi wapas aata hai.
  - `runUpTo(order, text)` wahi karta hai, par sirf un steps se jinka number `order` ya kam hai.
  - `removeSteps(order)` theek is number wale saare steps hata deta hai aur batata hai kitne the.

Steps kisi bhi number ke order mein jud sakte hain, do run ke beech bhi. Tumhari classes ke aas paas ka program apne steps bhi jodta hai: ek words ko ulta karta hai, ek aakhir mein words ki ginti likhta hai.

Python mein methods ke naam `add_step`, `run_up_to` aur `remove_steps` hain.
