Wo sabse pehla time dhoondho jab update shuru ho kar ek hi raat ki window ke andar khatam ho sake.

Metro apni machines ko sirf aakhri train ke baad aur pehli train se pehle chhune deti hai. Release robot metro ki ghadi mein nahi, UTC mein sochta hai, aur ek baar usne subah update shuru kar diya.

**`next_start(now, minutes, metro)` likho.** Update `minutes` minute leta hai, `now` se pehle shuru nahi ho sakta, aur poora ka poora **ek hi raat ki window ke andar** hona chahiye.

- `now`: UTC time, jaise `"2026-12-29T18:40"`.
- `metro["ahead"]`: metro ki ghadi UTC se kitne minute aage hai. Ye negative ho sakta hai, aur saal bhar ek jaisa rehta hai.
- `metro["nights"]`: ek weekday (`"mon"`, `"tue"`, `"wed"`, `"thu"`, `"fri"`, `"sat"`, `"sun"`) ke liye wo window jo us din **shuru** hoti hai, metro ki ghadi se `[from, until]`, jaise `["23:50", "04:40"]`. Agar ghadi par `until`, `from` ke baad nahi aata, to window agle din khatam hoti hai. Jo weekday nahi likha, uski koi window nahi.
- `metro["no_work"]`: metro ki ghadi ki tareekhein, jaise `"2026-12-31"`. Jo window aisi tareekh par shuru hoti hai wo nahi ginti, aadhi raat ke baad wala hissa bhi nahi.

Jo update theek `until` par khatam ho, wo chalega. Agar `now` kisi window ke andar hai aur bacha hua hissa kaafi lamba hai, to abhi shuru karo. Do windows ko kabhi mat jodo, chahe wo sati hui hon.

**UTC time usi form mein return karo jaisa `now` hai**, ya `None` agar hafte ki koi window itni lambi nahi.
