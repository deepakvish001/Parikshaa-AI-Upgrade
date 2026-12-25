Har farm crate ke weight ke liye processing steps ki apni registry rakhta hai. Step ek aam function `fn(value, *args, **kwargs)` hai jiske kuch arguments pehle se fix hain.

**`make_registry()` likho.** Ye ek farm ke liye `(register, build)` return karta hai; do farms kuch share nahi karte.

- `register(name, fn, *args, **kwargs)` step ko `name` par store karta hai, purana ho to badal deta hai.
- `build(*names, limit=None)` koi naam registered na ho to `None` return karta hai. Nahi to ek function `run(value)` return karta hai.
- `run(value)` value ko `names` ke order mein steps se guzarta hai, har step `fn(value, *args, **kwargs)` se. `limit` `None` na ho to **har** step ke baad value ko zyada se zyada `limit` tak kaat diya jaata hai. Ye `(result, uses)` return karta hai, jahan `uses` is `run` ki calls ginta hai, ye wali bhi.

Bani hui line steps ko waisa hi rakhti hai jaise wo **bante waqt** the; naam ko baad mein phir register karne se sirf baad mein bani lines badalti hain. Naam kai baar aa sakta hai, aur koi naam na ho to value nahi badalti.

Step functions aur unke aas paas ka program likha hua hai.
