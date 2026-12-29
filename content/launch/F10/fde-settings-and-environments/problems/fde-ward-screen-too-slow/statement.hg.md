Tumhara ward software gyarah hospitals ke andar unke servers par chalta hai. Karur mein head nurse Sister Philomena kehti hain ki bed wali screen har 60 second mein refresh hoti hai, jabki technician ne settings file mein 15 likha tha. Koi nahi bata sakta ki program asal mein kaunsi value use karta hai, aur wo kahan se aayi.

Setting teen jagah di ja sakti hai:

- `defaults`: tumhare program ke andar ki values. Jo bhi setting hai, uski ek value yahan hoti hai.
- `file`: us hospital ke server par rakhi settings file.
- `env`: chalte hue program ka environment, jo program start karne wala set karta hai.

**`settle(defaults, file, env)` likho.** `defaults` ki har setting ke liye wo value dhoondho jo use ho rahi hai: **`env` `file` se jeetta hai, aur `file` `defaults` se jeetti hai.**

- `file` ya `env` mein `null` (Python mein `None`) ka matlab hai "yahan set nahi hai": agli jagah dekho.
- `0`, `false` aur khaali text `""` asli values hain. Kisi ne inhe chuna hai.
- `file` ya `env` ka jo naam `defaults` mein nahi hai, wo hamari setting nahi hai. Use chhod do.

Ek dict return karo: har setting ke naam se `{"value": …, "from": …}`, jahan `from` `"env"`, `"file"` ya `"default"` hai.
