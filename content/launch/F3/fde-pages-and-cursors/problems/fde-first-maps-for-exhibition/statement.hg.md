Archive ki list ke pehle `need` maps laao, jabki ek call maange gaye se kam bhi bhej sakti hai.

Ek exhibition ko pehle 120 maps chahiye. Subah export ne 120 diye, shaam ko sirf 40, aur koi error nahi: busy archive kam maps bhejta hai.

**`first_maps(client, need)` likho.** `client.maps(skip, take)` ek call karta hai. Ye list ke pehle `skip` maps chhod kar dict lautata hai:

- `"maps"`: uske baad ke titles, **zyada se zyada** `take`, aksar kam;
- `"more"`: `true` agar abhi bheje gaye maps ke baad archive ke paas aur maps hain. Jab `more` `true` ho, to kam se kam ek map aaya hota hai.

Program har maanga hua `[skip, take]` print karta hai. Niyam:

- Har call mein **saare** wo maps maango jo abhi chahiye, us se zyada kabhi nahi.
- Jab kaafi ho jaayein ya aage kuch na ho, to dobara call mat karo.
- Do maps ka title ek jaisa ho sakta hai; dono gine jaate hain.

**Pehle `need` maps ke titles ki list return karo**, archive ke kram mein. Archive ke paas kam hon to saare return karo.
