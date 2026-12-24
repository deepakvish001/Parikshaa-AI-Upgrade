Ek chat app me log apna status pehle se plan kar sakte hain. Ek planned entry kehti hai: `time` se `person` ka status `status` dikhega. Wo us person ke agle planned time tak rehta hai. Log entries **time ke kisi bhi kram me** jodte aur hataate hain.

- `schedule(person, time, status)`: entry jodo. Agar person ki theek isi `time` par entry pehle se hai, to uska status badal do. Entry badli ho to `1` lautao, warna `0`.
- `cancel(person, time)`: person ki theek is `time` wali entry hatao. Entry thi to `1` lautao, warna `0`.
- `statusAt(person, time)`: person ki us sabse baad wali entry ka status lautao jiska time `time` **ke baad nahi** hai, ya aisi entry na ho to `0`. Status positive numbers hain.

**Class `StatusPlan` likho**, constructor `StatusPlan()` aur ye teen methods ke saath. Sawaal ke liye person ki saari entries mat padho. Python aur C me method `statusAt` ka naam `status_at` hai (C me `plan_new` bhi).
