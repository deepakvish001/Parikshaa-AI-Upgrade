Class 9 trek par ja rahi hai. Rao sir roster ko cards ki ek chain ki tarah rakhte hain: har card `p` par student ka tent number `val[p]`, agle card ki taraf ek arrow `next[p]`, aur us student ke trek buddy ke card ki taraf ek **buddy arrow** `buddy[p]` hai (`0` matlab koi nahi). Chain card `h` se shuru hoti hai aur har card se ek baar guzarti hai. Buddy arrow kisi bhi card ki taraf point kar sakta hai, khud us card ki taraf bhi.

Class do groups me bantti hai, to Rao sir doosre group ke liye roster ki ek **deep copy** banate hain. Copy me bilkul naye cards hain jinki ids `n + 1` se `2n` tak hain, **list ke kram me** numbered: chain ke pehle card (card `h`) ki copy `n + 1` hai, doosre card ki copy `n + 2`, aur aise hi. Copy ka har arrow copy ke ek card ki taraf point karta hai, usi jagah jahan original me original arrow point karta hai.

Copy ke baad dono groups apne-apne roster edit karte aur padhte hain. Har operation `1` aur `2n` ke beech ke ek card `x` ka naam leta hai:

- `val x`, `bud x`, `nxt x`: card `x` ka tent number, uske buddy ki id, ya uske next card ki id print karo (koi nahi ho to `0`);
- `setval x v`: card `x` ko tent number `v` milta hai;
- `setbud x y`: card `x` ko buddy `y` milta hai (koi nahi ke liye `0`; `0` se `2n` tak koi bhi id).

**Har `val`, `bud` aur `nxt` ka jawab print karo.** Ek card ka badlaav kabhi kisi doosre card ko nahi badalta.

Ek function `copyRoster(n, h, val, next, buddy)` likho (Python aur C me: `copy_roster`) jo cards `n + 1` se `2n` bhare. Input chain ko arrays ki tarah deta hai; tum asli nodes bana sakte ho ya arrays par kaam kar sakte ho.

> **Note:** Aisi copy jiske buddy arrows ab bhi original cards ki taraf point karte hain, ya jiske cards naye naamon wale original cards hi hain, deep copy nahi hai. Copy ke baad ke operations dono ko pakadne ke liye hain.
