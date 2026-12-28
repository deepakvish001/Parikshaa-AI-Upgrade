Ek cab app riders ke sawaalon ka jawab apne language model se deti hai, jo kiraye ki machines par chalta hai. Manager poochhta hai ki 1000 sawaal kitne rupaye ke padte hain.

`load[h]` ghanta $h$ mein requests per second hai, poore ghante barabar. Requests ka `hit` hissa cache se jawab pa leta hai aur machine tak nahi jaata. Baaki har request ek machine ko itne second busy rakhti hai:

$$s = \frac{\text{tokens\_in}}{\text{speed\_in}} + \frac{\text{tokens\_out}}{\text{speed\_out}}$$

Speeds tokens per second mein hain. Intezaar chhota rahe, isliye machine zyada se zyada `busy` hisse waqt hi busy reh sakti hai. Isliye ghanta $h$ ko itni machines chahiye:

$$\text{need}_h = \frac{\text{load}_h \cdot (1 - \text{hit}) \cdot s}{\text{busy}}$$

Machines **poori aur ghante ke hisaab se** kiraye par milti hain: har ghante ko wo sabse chhota poora number milta hai jo uski need poori kare, aur `least` se kam kabhi nahi. Jo need kisi poore number se zyada se zyada `0.000001` upar ho, wo wahi poora number maani jaati hai.

Ek machine ka kiraya `rent` rupaye per ghanta hai. Cache mein dekhne ka kharch `look` rupaye per 1000 requests hai, **har** request ke liye, mile ya na mile.

**`request_bill(load, hit, tokens_in, tokens_out, speed_in, speed_out, busy, least, rent, look)` likho.** `load` 1-D float array hai. Chaar numbers return karo:

1. kisi bhi ghante mein machines ki sabse badi ginti;
2. poora bill rupaye mein;
3. 1000 requests ke rupaye, saari requests gin kar; ek bhi na ho to 0;
4. idle share: kiraye ke machine time ka wo hissa jisme machines ke paas kaam nahi tha; kuch kiraye par na liya ho to 0.
