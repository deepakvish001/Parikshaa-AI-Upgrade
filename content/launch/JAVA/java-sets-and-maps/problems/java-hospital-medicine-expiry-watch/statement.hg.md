Hospital ke store mein ek dawai rakhi hai. Uska stock expiry day ke hisaab se likha jaata hai. Nurses "day `d` ya uske baad tak chalne wala pehla stock" dekhna chahti hain, aur store badalne par bhi use dekhti rehti hain.

**Class `Store` likho** jisme teen methods hon:

- `void add(int day, int units)`: `day` ko expire hone wali `units` aur units aati hain.
- `long discard(int today)`: jis stock ki expiry day `today` se **pehle** hai wo sab phenk do aur batao kitni units phenki.
- `SortedMap<Integer, Long> from(int day)`: wo stock (expiry day se units) jiski expiry day `day` ya uske baad hai. Jo return karo wo **hamesha up to date** rahe: baad ke `add` aur `discard` usme dikhne chahiye.

Program har `watch` ke liye `from` ek baar call karta hai aur mila hua map rakh leta hai. `peek k` us `k`-th rakhe map ka pehla day aur uski units print karta hai.
