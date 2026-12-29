Har setting ki wo value dhoondho jo program sach mein use karta hai, aur wo jagah jahan se wo aayi.

Ek nurse kehti hai ki bed wali screen der se refresh hoti hai, jabki technician ne settings file mein kam time likha tha. Koi nahi bata sakta ki kaunsi value use ho rahi hai. Teen jagah hain:

- `defaults`: tumhare program ke andar ki values. Jo bhi setting hai, uski ek value yahan hoti hai.
- `file`: us hospital ke server par rakhi settings file.
- `env`: chalte hue program ka environment, jo program start karne wala set karta hai.

**`settle(defaults, file, env)` likho.** `defaults` ki har setting ke liye **`env` `file` se jeetta hai, aur `file` `defaults` se jeetti hai.**

- `file` ya `env` mein `null` (Python mein `None`) ka matlab hai "yahan set nahi hai": agli jagah dekho.
- `0`, `false` aur khaali text `""` asli values hain. Kisi ne inhe chuna hai.
- `file` ya `env` ka jo naam `defaults` mein nahi hai, use chhod do.

**Ek dict return karo**: har setting ke naam se `{"value": …, "from": …}`, jahan `from` `"env"`, `"file"` ya `"default"` hai.
