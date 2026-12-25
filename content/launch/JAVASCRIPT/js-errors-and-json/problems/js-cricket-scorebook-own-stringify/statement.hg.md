Club ke scorer ke purane tablet ka `JSON.stringify` kharab hai: wo sirf ek string par chalta hai. Tumhare code ko scorebook ki values khud JSON mein badalni hain.

**Function `toText(value)` likho.** Ye wahi return karta hai jo `JSON.stringify(value)` karta, aur jahan wo cycle par throw karta wahan `TypeError` throw karta hai.

- Agar object mein `toJSON` method hai to use **ek baar** key ke saath call karo (di gayi value ke liye `""`, property ka naam, ya index string mein) aur uska result likho.
- `undefined` aur functions: objects se hata diye jaate hain, arrays mein `null` likhe jaate hain; seedhe diye gaye hon to result `undefined` hai (string nahi).
- `NaN` aur `Infinity` `null` likhe jaate hain, `-0` `0`.
- Cycle matlab object ya array jo apni properties se khud ko hi rakhta hai. Wahi object do alag jagah ho to chalta hai.

`JSON.stringify` sirf string quote karne ke liye call kar sakte ho. Program kai values par ek ke baad ek `toText` call karta hai aur har result print karta hai.
