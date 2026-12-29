Tumhara release robot UTC mein sochta hai. Metro apni ghadi mein sochti hai: machines ko sirf raat ko chhu sakte hain, aakhri train ke baad aur pehli train se pehle. Pichhle mahine robot ne metro ki ghadi se subah chhe baj kar das minute par update shuru kar diya, aur chaar sau log kaali screens ke saamne khade rahe.

**`next_start(now, minutes, metro)` likho**: sabse pehla pal, `now` se pehle nahi, jab `minutes` minute lene wala update shuru ho sakta hai aur poora ka poora **ek hi raat ki window ke andar** rehta hai.

- `now` UTC time hai, jaise `"2026-12-29T18:40"`. Isi form mein UTC time return karo.
- `metro["ahead"]`: metro ki ghadi UTC se kitne minute aage hai. Ye negative bhi ho sakta hai, aur saal bhar ek jaisa rehta hai.
- `metro["nights"]`: ek weekday (`"mon"`, `"tue"`, `"wed"`, `"thu"`, `"fri"`, `"sat"`, `"sun"`) ke liye wo window jo us din **shuru** hoti hai, metro ki ghadi se `[from, until]`, jaise `["23:50", "04:40"]`. Agar ghadi par `until`, `from` ke baad nahi aata, to window agle din khatam hoti hai. Jo weekday nahi likha, uski koi window nahi.
- `metro["no_work"]`: metro ki ghadi ki tareekhein, jaise `"2026-12-31"`. Jo window aisi tareekh par shuru hoti hai wo nahi ginti, aadhi raat ke baad wala hissa bhi nahi.

Jo update theek `until` par khatam ho, wo chalega. Agar `now` pehle se kisi window ke andar hai aur bacha hua hissa kaafi lamba hai, to abhi shuru karo. Do windows ko jod kar ek kabhi nahi banate, chahe wo sati hui hon.

Agar hafte ki koi window itni lambi nahi, to `None` return karo.
