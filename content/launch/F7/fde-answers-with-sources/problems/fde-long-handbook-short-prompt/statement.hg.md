Ek student poochhta hai: "Beemar tha to paper chhoot gaya, aur meri hostel leave bhi khatam ho gayi. Ab kya karoon?" Jawab ke liye exam rules, hostel rules aur pichhle hafte ke notices chahiye. Sarvodaya University fixed words wale prompt ke paise deti hai. Pehle version mein exam rules ne akele hi use bhar diya, aur hostel wala rule model tak pahuncha hi nahi.

Ab har part ka hissa hai. **`share_words(budget, fixed, parts)` likho.**

- `budget` matlab call zyada se zyada kitne words le sakti hai.
- `fixed` matlab unme se kitne hamesha chahiye: instructions, question aur jawab ki jagah.
- `parts` dicts ki list hai: `name`, `percent`, aur `passages`, sabse achha pehle. Har passage mein `rule` aur uske `words` hain. Prompt mein passage apne `words` se **ek word zyada** leta hai, apne number ke liye.

`fixed` agar `budget` se zyada ho to `None` return karo: ye question poocha hi nahi ja sakta. Warna `rest = budget - fixed` do rounds mein baant-ta hai:

1. **Apni jagah.** Har part ke paas `rest * percent // 100` words ki jagah hai. Wo apne passages kram se leta hai, aur us pehle passage par ruk jaata hai jo uski bachi hui jagah mein nahi aata.
2. **Saanjha pot.** `rest` ke jo words kisi passage ne nahi liye, wo sab ab ek pot hain. Parts usi kram mein ek baar aur aate hain. Har part wahin se aage badhta hai jahan ruka tha, jab tak passage pot mein aaye use leta hai, aur jo pehla na aaye us par ruk jaata hai. Phir agle part ki baari.

Passage poora liya jaata hai ya bilkul nahi, aur part kisi passage ko laangh kar aage nahi jaata. `{"take": take, "free": free}` return karo: `take` mein har part ke naam par uske liye hue rules ki list hai, kram se, aur `free` wo hai jo pot mein bacha.
