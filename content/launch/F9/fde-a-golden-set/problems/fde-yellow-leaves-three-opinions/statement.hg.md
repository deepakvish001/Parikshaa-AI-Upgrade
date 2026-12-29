Kai logon ke votes se sawaal ka sahi label tay karo, rules ke ek pakke kram se.

Patte peele ho rahe hain: crop advice line ki ek agronomist paani ki kami kehti hai, doosra manure, teesri pest. AI helper ko is sawaal par number tabhi de sakte hain jab line khud sahi jawab jaanti ho.

**`settle(question, experts, senior)` likho.**

- `question` mein `q`, `crop` aur `votes` hain, yaani `{"who": ..., "label": ...}` ki list, har insaan ka zyada se zyada ek.
- `experts` crop se uske expert ke naam ka dict hai. Kuch crops ka koi expert nahi.
- `senior` ek naam hai.

Jis vote ka label `unsure` hai wo **raay nahi hai**: har rule se pehle use hata do. Phir jo rule pehle label de wahi jeetta hai:

1. **majority**: kam se kam do raay hain, aur unmein se **aadhe se zyada** ek hi label kehti hain.
2. **expert**: sawaal ki crop ke expert ne raay di hai. Wo label lo.
3. **senior**: senior ne raay di hai. Wo label lo.
4. **open**: kisi se baat nahi bani. Label `null` hai.

**`{"label": ..., "how": ...}` return karo**, jahan `how` us rule ka naam hai.
