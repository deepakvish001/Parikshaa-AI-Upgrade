API ke jawab ko schema se milao aur har dikkat uski theek jagah ke saath batao.

Ek grain corporation railway ki wagon feed apne stock system mein load karti hai. Teen baar feed chupchaap badli, aur ek hafte baad galat stock se pata chala. Use **saari** dikkatein ek hi message mein chahiye, railway ko bhejne ke liye.

**`check(answer, schema)` likho.** Schema ek dict hai:

- `type` inme se ek hai: `text`, `whole`, `yesno`, `list`, `object`. `whole` poora number hai (`12`); `true` aur `false` `yesno` hain, `whole` kabhi nahi.
- `object` mein `fields` hai: har naam se uska apna schema.
- `list` mein `items` hai: har item ka schema.
- Field par `"optional": true` ka matlab hai ki uska naam missing ho sakta hai.
- `"nullable": true` ka matlab hai ki value `null` ho sakti hai.

`optional` aur `nullable` do alag vaade hain: optional field bina `nullable` ke `null` bheji gayi to wo dikkat hai. Jo field schema nahi jaanta wo **dikkat nahi hai**.

**Dikkaton ki list return karo**, har ek dict jisme `at` aur `what` hain. `what` ye hai:

- `missing`: bina `optional` wali field nahi hai;
- `null`: value bina `nullable` ke `null` hai;
- `type`: value kisi aur type ki hai. Uske andar aage mat dekho.

`at` jagah hai: naam `.` se jude hue, aur list ke item `i` ke liye `[i]`, ginti 0 se, jaise `wagons[2].load.kg`. Poora jawab khud `""` par hai.
