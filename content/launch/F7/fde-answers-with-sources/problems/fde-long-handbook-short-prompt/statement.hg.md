**`share_words(budget, fixed, parts)` likho: prompt ke words kai parts mein baanto, taaki koi part use akela na bhar de.**

University ke helper ko ek question ke liye exam rules, hostel rules aur notices chahiye. Exam rules ne prompt bhar diya, aur hostel wala rule model tak pahuncha hi nahi.

- `budget`: call zyada se zyada kitne words le sakti hai.
- `fixed`: unme se kitne hamesha chahiye.
- `parts`: dicts ki list, jinme `name`, `percent` aur `passages` hain, sabse achha pehle. Passage mein `rule` aur uske `words` hain. Prompt mein wo apne `words` se **ek word zyada** leta hai, apne number ke liye.

`fixed` agar `budget` se zyada ho to **`None` return karo**. Warna `rest = budget - fixed` do rounds mein baanto:

1. **Apni jagah.** Har part ke paas `rest * percent // 100` words ki jagah hai. Wo passages kram se leta hai, aur us pehle par ruk jaata hai jo uski bachi hui jagah mein nahi aata.
2. **Saanjha pot.** `rest` ke jo words ab tak use nahi hue, wo sab ek pot hain. Parts usi kram mein ek baar aur aate hain. Har part wahin se aage badhta hai jahan ruka tha, aur pot se passages leta hai jab tak koi ek na aaye. Phir agle part ki baari.

Passage poora liya jaata hai ya bilkul nahi, aur part kisi passage ko laanghta nahi.

**`{"take": take, "free": free}` return karo**: `take` mein har part ke naam par uske liye hue rules ki list hai, kram se, aur `free` wo hai jo pot mein bacha.
