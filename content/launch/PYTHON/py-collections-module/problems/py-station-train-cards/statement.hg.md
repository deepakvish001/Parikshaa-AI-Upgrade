Station har train ka ek card rakhta hai: uska `number`, `platform` aur kitne minute `late` hai. Card par kabhi likha nahi jaata. Badlaav ek **naya card** banata hai, aur jisne purana rakha tha uske paas purani baatein hi rehti hain.

**`Train` aur teen functions likho.**
- `Train`: `number`, `platform`, `late` fields wala named tuple, isi order mein. Driver `Train(number, platform, late)` call karta hai, `t.number`, `t[2]` padhta hai aur `a, b, c = t` se unpack karta hai.
- `delay(t, m)`: ek naya card return karta hai jo `t` se `m` minute zyada late ho.
- `move(t, p)`: platform `p` wala naya card return karta hai.
- `worst(trains)`: sabse zyada `late` wala card return karta hai; barabar hon to sabse chhote `number` wala.

Driver cards ki list rakhta hai aur print karta hai.
