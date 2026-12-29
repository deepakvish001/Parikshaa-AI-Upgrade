"Patte kinaare se peele ho rahe hain." Crop advice line ki ek agronomist kehti hai paani ki kami hai, doosra kehta hai manure, teesri kehti hai pest. AI helper ko is sawaal par number tabhi de sakte hain jab line khud sahi jawab jaanti ho. Isliye Meera aur agronomists ne rules ka ek kram tay kiya.

**`settle(question, experts, senior)` likho.** `question` mein `q`, `crop` aur `votes` hain, yaani `{"who": ..., "label": ...}` ki ek list; ek sawaal par koi do baar vote nahi deta. `experts` crop se uske expert ke naam ka dict hai; kuch crops ka koi expert nahi. `senior` ek naam hai.

Jis vote ka label `unsure` hai wo **raay nahi hai**: har rule se pehle use hata do. Phir jo rule pehle label de wahi jeetta hai:

1. **majority**: kam se kam do raay hain, aur unmein se **aadhe se zyada** ek hi label kehti hain.
2. **expert**: sawaal ki crop ke expert ne raay di hai. Uska label liya jaata hai.
3. **senior**: senior ne raay di hai. Wo label liya jaata hai.
4. **open**: kisi se baat nahi bani. Label `null` hai, aur jab tak koi dekhe nahi tab tak sawaal set se baahar rehta hai.

`{"label": ..., "how": ...}` lautao, jahan `how` us rule ka naam hai.
