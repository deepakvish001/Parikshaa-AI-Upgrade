Meena ki kirana dukaan me ek billing scanner hai. Wo do tarah ki lines likhta hai:

- `+ code price` : is code ka ek item is price par scan hua.
- `- code` : customer is code ki **sabse haal me scan hui copy** wapas karta hai jo abhi bill par hai.

Ek hi code ke alag scans par alag price ho sakte hain, kyunki din me offers badalte hain. Jis code ki koi copy bill par nahi hai, us par `-` line kuch nahi karti, aur scanner use ek **galat removal** ginta hai.

**Aakhri bill amount, bill par bache items ki ginti, aur galat removals ki ginti batao.**

Function `billSummary(ops, codes, prices)` likho (Python aur C me: `bill_summary`) jo ye teen numbers lautaye.
