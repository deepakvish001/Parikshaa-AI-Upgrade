Farida ek wholesale grocer mein kharidari sambhalti hai. Purchase agent use ek card dikhata hai, "80 bags cheeni, Kisan Sugar, delivery par payment", aur wo yes dabati hai. Phir agent ne mill se thodi der baat ki aur uske yes ke saath 800 bags ka order bhej diya. Program ne sirf ye dekha tha ki **koi** yes hai.

Yes theek usi call ke liye hai jo card par thi, aur ek hi baar ke liye.

**`gate(cards, calls)` likho.** `cards` ek dict hai: yes ke number se us tak jo card par tha, `{"tool": ..., "args": {...}}`. Har call mein `yes` (aisa number, ya `None`), `tool` aur `args` hain. Calls ko kram se lo aur har ek ke liye ek dict wali list return karo. Jo rule pehle baithe wahi faisla karta hai:

1. Number `None` hai ya `cards` mein nahi hai: `{"run": False, "why": "no yes"}`.
2. Pehle wali koi call is yes ke saath chal chuki hai: `{"run": False, "why": "used"}`.
3. Kuch card jaisa nahi hai: `{"run": False, "why": "changed", "fields": [...]}`. Isse yes **kharch nahi** hota.
4. Warna `{"run": True}`, aur yes kharch ho gaya.

`fields` mein, kisi bhi kram mein, har us argument ka naam hai jo card aur call mein same nahi hai, ya jo sirf ek mein hai. Tool doosra ho to list mein `"tool"` bhi hai.

Do values tabhi same hain jab wo same JSON hon: same type aur same content. Number `80` text `"80"` nahi hai, `1` `true` nahi hai, aur `null` missing argument ke barabar nahi hai. Text mein har letter aur space ginta hai. List mein kram ginta hai; dict ke andar nahi.
