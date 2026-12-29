**`board(wagons)` mein kya galat hai dhoondo aur theek karo.** Ye railway ki wagon feed ko steel mill ke yard board ke numbers mein badalta hai.

Ek raat ek district ke tracker mein bijli nahi thi. Aadhe wagon kahan hain kisi ko pata nahi tha, phir bhi board bola ki lagbhag sab time par hain. *Not told* wala dabba hamesha 0 dikhata hai, aur us raat tonnes bhi kam the.

Har wagon ek dict hai jisme `no` hai, aur railway ko pata ho to:

- `late_min`: kitne minute late, time par ho to `0`;
- `tonnes`: uska load, khaali wagon ka `0`.

Jab railway ko value pata nahi hoti, kuch zone naam hi nahi bhejte aur kuch `null` bhejte hain.

**Ek dict return karo:**

- `on_time`: kitne wagon ke baare mein **pata** hai ki wo 15 minute ya kam late hain;
- `late`: kitne ke baare mein pata hai ki wo 15 minute se zyada late hain;
- `not_told`: kitne wagon ka delay pata nahi hai;
- `average`: jo delay pata hain unka average, poore minute mein, aadha upar ki taraf; ek bhi delay pata na ho to `None`;
- `tonnes`: total load, par tabhi jab **har** wagon ka load pata ho; warna `None`.
