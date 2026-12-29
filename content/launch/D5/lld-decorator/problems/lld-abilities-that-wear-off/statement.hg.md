**`Strong`, `Rage` aur `Player` classes likho**, taaki player apni body ke upar abilities pehen sake aur unme se koi bhi wapas kho sake, sirf aakhri nahi.

`Fighter` interface diya hai, jisme `power()` aur `shield()` hain, aur `Ability` class bhi. `Ability` ek `Fighter` hai jo doosre `Fighter` ke upar lipta hai:

- `wrap(fighter)` uske andar ka fighter set karta hai, `inside()` wahi return karta hai. Free ability ke andar kuch nahi: `inside()` `None` ya `null` hai.
- `power()` aur `shield()` wahi batate hain jo andar wala fighter batata hai. Tumhari abilities ise badalti hain.

Ye likho:

- `Strong(add)`, ek ability: uski power andar ki power plus `add` hai. Shield waisi hi rehti hai.
- `Rage()`, ek ability: uski power andar ki power ka do guna hai, uski shield andar ki shield ki aadhi, neeche round karke.
- `Player(body)`: `body` ek `Fighter` hai jo program ne banaya.
  - `gain(ability)`: ability ko player ki abhi ki har cheez ke upar pehnata hai aur true deta hai. Ability free na ho, kyunki ye ya doosra player use pehne hai, to kuch nahi badalta aur jawab false hai.
  - `lose(ability)`: theek yahi ability nikaalta hai, wo jahan bhi ho, aur true deta hai. Baaki apne kram mein rehti hain, aur nikli hui phir free hai. Is player ne wo pehni hi na ho to kuch nahi badalta aur jawab false hai.
  - `power()`, `shield()`: sabse bahar wala fighter abhi jo batata hai.

Abilities pehne hue body aur strong ho sakti hai. Program ke paas apni ek ability bhi hai, `Cap`, aur wo pehni hui ability se seedhe uski power poochhta hai: **abilities sach mein ek doosre ke upar lipti honi chahiye**.
