Mandi ka ek khareedaar bina kaate jaanna chahta hai ki aam kitna meetha hai. Ek chhota lamp aam par baari baari `d` rang ki roshni daalta hai, aur sensor likhta hai ki kitni roshni wapas aayi: har aam ke `d` numbers.

Rishta seekhne ke liye wo bas kuch hi aam kaat sakta hai. Isliye `n` kate hue aam hain, unke light numbers aur naapi hui mithaas ke saath, aur `m` poore aam hain jinke sirf light numbers hain. Rang paint ki dukaan jitne hain aur kate aam muththi bhar. Mithaas ka meter ekdum sahi nahi hai, kai rang lagbhag ek hi baat kehte hain, aur koi rang ek hi number par atka bhi ho sakta hai.

Uske bete ne rangon ke aise weights dhoonde jo har kate aam ki mithaas **bilkul sahi** dete hain. Poore aamon par uske andaaze aksar sabke liye ek hi number bolne se behtar nahi the.

**`guess_sweetness(light, sweet, fresh)` likho.** `light` ek `(n, d)` float array hai, `sweet` mein `n` naapi hui values hain, aur `fresh` poore aamon ka `(m, d)` array hai. `m` numbers return karo: jitni mithaas tum sochte ho.

Tumhare numbers $\hat y_i$, poore aamon ki naapi hui values $y_i$ aur unka mean $\bar y$ ho, to case ki galti ye hai:

$$R = \sqrt{\frac{\sum_{i=1}^{m} (\hat y_i - y_i)^2}{\sum_{i=1}^{m} (y_i - \bar y)^2}}$$

Sabke liye ek hi number bolne par $R \ge 1$ aata hai. **Bar: file ke cases par $R$ ka mean zyada se zyada `0.42`.** Koi bhi tareeka chalega, aur tumhara output dikhaye gaye output jaisa hona zaroori nahi. Har case ek alag lamp aur alag kism ka aam hai.

Function ke aas paas ka program cases padhta hai aur tumhare numbers print karta hai.
