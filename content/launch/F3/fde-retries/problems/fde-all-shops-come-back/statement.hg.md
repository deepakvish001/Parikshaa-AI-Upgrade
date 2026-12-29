Pata karo ki outage ke baad har dukaan kab retry karti hai, aur courier ke sabse busy second mein kitni bheed hoti hai.

Outage ke baad hamari sab dukaanon ne wahi 8 second wait kiya, ek hi second mein wapas aayi, aur courier phir gir gaya. Isliye ab ek nikaala gaya number waits ko phailata hai.

**`come_back(shops, base, top, limit)` likho.** Har dukaan mein `shop` (uska naam), `failed_at` (ek second), `tries` (ab tak uski kitni calls fail hui, 1 ya zyada), `draw` (uska nikaala hua number, 0 se 999) aur `retry_after` (courier ne kitne second maange, ya `null`) hai.

1. **Window** `base * 2 ** (tries - 1)` second hai, par zyada se zyada `top`.
2. **Spread** `draw * (window + 1) // 1000` hai, 0 se window tak ek poora number.
3. Dukaan `failed_at + spread` par wapas aati hai, aur `retry_after` ho to `failed_at + retry_after + spread` par.

**Ek dict return karo:**

- `"back"`: har dukaan ke naam se us second tak ka dict, jab wo wapas aati hai;
- `"busiest"`: do numbers ki list, wo second jab sabse zyada dukaanein aati hain aur wo kitni hain. Kai barabar hon to sabse pehla do;
- `"refused"`: kul kitni calls mana hoti hain. Courier ek second mein sirf `limit` calls leta hai.
