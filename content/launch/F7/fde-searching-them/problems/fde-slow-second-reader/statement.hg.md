Pehli search tez aur kachchi hai. Vendor ek **scorer** bhi bechta hai jo text ko sach mein question ke saamne rakh kar padhta hai. Wo achha hai par dheema, aur caller line par hai, isliye calls ki limit hai. Trial mein operators ne dekha: lambe circulars kabhi upar nahi aaye, kyunki jawab unke doosre page par tha. Aur jab scorer busy tha, achhe circulars screen se gayab ho gaye.

`hits` pehli search ka result hai, sabse achha pehle: dicts jinme `id` aur `text` hain. `scorer` tumhe diya gaya hai:

- `scorer.rate(texts)` 1 se `scorer.size` texts ki list leta hai aur unke scores ki list deta hai, 0 (koi doosri baat) se upar poore numbers. Wo har text ke sirf **pehle `scorer.limit` words** padhta hai aur baaki ke baare mein kuch nahi batata. Kabhi wo busy hota hai aur `None` deta hai: kuch padha nahi gaya, par call kharch ho gayi;
- `scorer.left()` batata hai ki kitni calls bachi hain. Bina bachi call ke, ya zyada texts ke saath call karne par program khatam ho jaata hai.

**`second_look(scorer, hits, k)` likho:**

1. Har text ke words ko `scorer.limit` words ke **pieces** mein kaato; aakhri piece chhota ho sakta hai. Piece ke words ko ek space se jodo.
2. Saare pieces ek line mein rakho: pehle hit ke pieces kram se, phir doosre hit ke, aur aage bhi. Isi kram mein bhejo, har call mein `scorer.size`; sirf aakhri call mein kam ho sakte hain. `None` ke baad wahi pieces phir bhejo. Tab ruko jab saare pieces rate ho jaayein ya koi call na bache.
3. Hit tab **judged** hai jab uske saare pieces rate ho gaye. Uska score uska **sabse achha** piece hai.

Is kram ki pehli `k` IDs return karo: pehle 0 se bade score wale judged hits, sabse bada score pehle, barabar wale pehli search ke kram mein; phir wo hits jo judged **nahi** hue, pehli search ke kram mein. Score 0 wala judged hit kisi aur baare mein hai aur chhod diya jaata hai.

Function ke aas paas ka program scorer ban jaata hai aur tumhari list aur calls ki ginti print karta hai.
