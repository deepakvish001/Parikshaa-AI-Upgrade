Post office har parcel ka label print karta hai. Clerks aksar city aur collect karne wala cash ulta kar dete the, isliye ab ye dono **naam lekar** hi dene hain.

**`label(name, *, city, cod, **extras)` likho**, jahan na dene par `city` `"Pune"` ho aur `cod` `0`.

- Sirf `name` bina naam ke diya ja sakta hai. `label("ravi", "Agra")` jaisi call ko `TypeError` dena chahiye.
- Baaki koi bhi naam wali values, jaise `gate=4`, accept hoti hain.
- Ek string return karo: name, city aur cod, phir har extra `key=value` ki tarah **usi order mein jisme call ne diya**, sab ek ek space se alag.

Aas paas ka program likha hua hai.
