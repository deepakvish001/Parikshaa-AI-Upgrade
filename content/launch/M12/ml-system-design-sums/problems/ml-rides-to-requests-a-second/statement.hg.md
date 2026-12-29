App ke average requests per second, peak hour ke requests per second aur disk space ka estimate lagao.

**`daily_load(users, copies, days, calls, size, keep, shape)` likho.**

- `users` log roz app kholte hain.
- Service $i$ ko har ek se roz `calls[i]` requests milti hain, aur wo har request par `size[i]` bytes likhti hai.
- Ek din ka data `keep[i]` din rakha jaata hai; `keep[i] = 0` ho to kuch store nahi hota.
- `shape` mein har service ki ek row aur 24 columns hain, har ghante ka ek. Service $i$ ki requests ghanton mein row $i$ ke anupaat mein bat-ti hain. Rows ka jod 1 **nahi** hota. Sab zeros wali row matlab din bhar barabar use.

$$\text{load}_h = \frac{1}{3600} \sum_i \text{users} \cdot \text{calls}_i \cdot \frac{\text{shape}_{i,h}}{\sum_j \text{shape}_{i,j}}$$

**Teen numbers return karo:**

1. poore app ke din bhar ke average requests per second;
2. sabse busy ghante ke requests per second, sabse bada $\text{load}_h$;
3. theek `days` poore din chalne ke baad disk par gigabytes. Har byte `copies` baar store hota hai, aur gigabyte $10^9$ bytes hai. Service ke paas uske pichhle `keep[i]` dinon ka data hota hai, ya app usse naya ho to saare dinon ka.

Inputs ko mat badalna.
