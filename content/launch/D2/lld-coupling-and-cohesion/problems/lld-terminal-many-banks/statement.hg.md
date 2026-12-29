**Card terminal ko ek bank ke codes se azaad karo**, taaki wo kisi bhi bank ke saath chale aur din mein bank badal sake.

Starter ka `OldTerminal` chalta hai, par sirf North Bank ke saath: wo paise bhejta hai aur jawab ko North ke code numbers se milata hai.

Dono banks ki lines di hui hain aur badli nahi ja sakti:

- `NorthLine` mein `swipe(card, paise)` hai jo ek number return karta hai: `0` matlab paid, `91` aur `96` matlab busy, **baaki har number** inkaar hai.
- `SouthLine` mein `transfer(rupees, card)` hai jo ek shabd return karta hai: `done` matlab paid, `wait` matlab busy, **baaki har shabd** inkaar hai.

`Gateway` interface bhi diya hua hai. Uska method `charge(card, rupees)` teen mein se ek shabd return karta hai: `paid`, `declined` ya `busy`. Ye likho:

- `NorthGateway(line)` aur `SouthGateway(line)`: dono apne bank ki line ke upar ek `Gateway` hain. Ek `charge` line ko theek ek baar istemal karta hai.
- `Terminal(gateway, tries)`:
  - `pay(card, rupees)` card se paise leta hai aur gateway ka shabd return karta hai. Jab tak jawab `busy` ho wo phir poochta hai, kul `tries` baar tak; phir `busy` return karta hai.
  - `use(gateway)` agle payments ke liye doosra gateway lagata hai. Takings bani rehti hain.
  - `takings()` is terminal ke un saare payments ke rupees return karta hai jo `paid` hue.

Kai terminals ek saath chalte hain, aur program ke paas apna ek gateway bhi hai.
