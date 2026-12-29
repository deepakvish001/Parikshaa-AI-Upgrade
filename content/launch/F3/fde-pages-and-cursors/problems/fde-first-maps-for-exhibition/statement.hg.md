Meenal purane maps ki exhibition bana rahi hai. Usne "archive ki list ke pehle 120 maps" maange. Subah export ne 120 diye, shaam ko sirf 40, aur koi error nahi. Archive ne samjhaya: jab wo busy hota hai, to maange gaye se kam maps bhejta hai.

**`first_maps(client, need)` likho.** Ye pehle `need` maps ke titles list mein return karta hai, archive ke kram mein. Archive ke paas kam maps hon to saare return karo.

`client.maps(skip, take)` ek call karta hai. Ye list ke pehle `skip` maps chhod kar dict lautata hai:

- `"maps"`: uske baad ke titles, **zyada se zyada** `take`, aksar kam;
- `"more"`: `true` agar abhi bheje gaye maps ke baad archive ke paas aur maps hain. Jab `more` `true` ho, to kam se kam ek map aaya hota hai.

Har call se archive ko takleef hoti hai, isliye har call mein **saare** wo maps maango jo abhi chahiye, us se zyada kabhi nahi. Jab kaafi ho jaayein ya aage kuch na ho, to dobara call mat karo. Do maps ka title ek jaisa ho sakta hai; dono gine jaate hain.

Function ke aas paas ka program archive ban jaata hai, aur tumhara return kiya hua aur har maanga hua `[skip, take]` print karta hai.
