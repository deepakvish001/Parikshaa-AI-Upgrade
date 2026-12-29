Hamara program saikdon dukaanon ke liye pickup book karta hai. Ek shaam courier ek minute ke liye band ho gaya, aur har dukaan ki call ek hi second mein fail hui. Sab ne wahi 8 second wait kiya, sab ek hi second mein wapas aaye, aur courier phir gir gaya. Ab support chahta hai ki har wait ek nikaale gaye number se faile, aur ek report bataye ki plan kaafi hai ya nahi.

**`come_back(shops, base, top, limit)` likho.** Har dukaan mein `shop` (uska naam), `failed_at` (ek second), `tries` (ab tak uski kitni calls fail hui, 1 ya zyada), `draw` (uska nikaala hua number, 0 se 999), aur `retry_after` hai: courier ne kitne second maange, ya `null`.

1. Dukaan ki **window** `base * 2 ** (tries - 1)` second hai, par zyada se zyada `top`.
2. Uska **spread** `draw * (window + 1) // 1000` hai: 0 se window tak ek poora number, har ek lagbhag barabar baar.
3. `retry_after` na ho to dukaan `failed_at + spread` par wapas aati hai. Ho to `failed_at + retry_after + spread` par, yaani courier ne jitna maanga usse pehle kabhi nahi.

Ek dict return karo:

- `"back"`: har dukaan ke naam se us second tak ka dict, jab wo wapas aati hai;
- `"busiest"`: do numbers ki list, wo second jab sabse zyada dukaanein aati hain aur wo kitni hain. Kai seconds barabar hon to sabse pehla do;
- `"refused"`: courier ek second mein sirf `limit` calls leta hai aur baaki mana kar deta hai. Kul kitni calls mana hongi?
