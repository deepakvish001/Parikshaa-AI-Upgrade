Ek state grain corporation har ghante railway ki wagon feed apne stock system mein load karti hai. Is saal teen baar feed chupchaap badli, aur har baar corporation ko ek hafte baad galat stock se pata chala. Mr. Lepcha, jo system chalate hain, chahte hain ki har jawab pehle check ho, aur **saari** dikkatein ek hi message mein aayein, theek jagah ke saath, taaki wo use railway ko bhej saken.

**`check(answer, schema)` likho.** Schema ek dict hai:

- `type` inme se ek hai: `text`, `whole`, `yesno`, `list`, `object`.
- `object` mein `fields` hai: har naam se uska apna schema.
- `list` mein `items` hai: har item ka schema.
- Field par `"optional": true` ka matlab hai ki uska naam missing ho sakta hai.
- `"nullable": true` ka matlab hai ki value `null` ho sakti hai.

`whole` poora number hai (`12`); `true` aur `false` `yesno` hain, `whole` kabhi nahi. Jis field par `optional` nahi, uska hona zaroori hai, aur jis value par `nullable` nahi, wo `null` nahi ho sakti. Ye do alag vaade hain: optional field chhodi ja sakti hai, par agar wo bina `nullable` ke `null` bheji gayi to wo dikkat hai.

Dikkaton ki list return karo, har ek dict jisme `at` aur `what` hain:

- `missing`: jo field honi chahiye wo nahi hai;
- `null`: value `null` hai aur ho nahi sakti;
- `type`: value kisi aur type ki hai. Uske andar aage mat dekho.

`at` jagah hai: naam `.` se jude hue, aur list ke item `i` ke liye `[i]`, ginti 0 se, jaise `wagons[2].load.kg`. Poora jawab khud `""` par hai.

Jo field schema nahi jaanta wo **dikkat nahi hai**: railway nayi cheezein jod sakti hai.
