**`Retry`, `Cache`, `Timing` aur `Client` classes likho**, ek aisi service ke upar jo slow hai aur kabhi kabhi fail hoti hai.

Ye diya hua hai:

- `Service`: `call(key)` `0` ya usse bada number deta hai, ya `-1` jab wo fail hui.
- `Clock`: `now()` ms mein time hai, `sleep(ms)` rukta hai. Service ki calls bhi isi par time leti hain.
- `Counts`: `add(name, amount)` us naam ki ginti mein jodta hai.

Chaaron classes `Service` hain. Pehli teen ek doosri service, `inner`, ke upar hain:

- `Retry(inner, tries, wait, clock, counts)` `inner` ko tab tak call karta hai jab tak jawab `-1` na ho, zyada se zyada `tries` baar. Pehli ke baad har try se pehle wo `wait` ms sota hai aur `retries` mein 1 jodta hai. Saari tries fail hon to `gaveup` mein 1 jodta hai aur `-1` deta hai, bina phir soye.
- `Cache(inner, life, clock, counts)` har key ka aakhri achha jawab rakhta hai, us time ke saath **jab wo pahuncha**.
  - `life` ms se kam purana: `hits` mein 1 jodta hai aur rakha hua jawab deta hai.
  - Warna `misses` mein 1 jodta hai aur `inner` ko ek baar call karta hai. Achha jawab rakha aur return kiya jaata hai.
  - `inner` fail ho to `-1` nahi rakha jaata. Purana jawab ho to `stale` mein 1 jodta hai aur wahi purana deta hai, jo apne purane time ke saath rehta hai. Na ho to `-1` deta hai.
- `Timing(inner, clock, counts)` `calls` mein 1 aur `inner` ki call ne jitne ms liye wo `ms` mein jodta hai.

`Client(service, tries, wait, life, clock, counts)` `service` ke upar teeno ka ek ek lagata hai, sab usi `counts` ke saath, **us kram mein jisse ye sach ho**:

- `calls` aur `ms` client ki har call ko ginte hain, unhe bhi jinka jawab cache se aaya.
- Client ki ek call `misses` mein zyada se zyada 1 jodti hai, chahe kitni bhi tries lagein.

Program tumhari teen classes ko khud bhi doosre kram mein lagata hai. Kai clients ek hi service istemal kar sakte hain, har ek apne cache aur apne `Counts` ke saath.
