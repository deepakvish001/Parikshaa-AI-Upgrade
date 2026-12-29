**`Wizard` class likho**, kai pages ka ek form jo kisi checkpoint par wapas jaakar wahan se doosra raasta le sake.

`Route` interface diya hua hai. `next(page, form)` wo page return karta hai jo `page` ke baad aata hai; `form` field se value ka map hai. Program apna route laata hai, aur uske jawab waqt ke saath badal sakte hain.

- `Wizard(route, first)` khaali form ke saath `first` page kholta hai.
- `page()` khula hua page return karta hai.
- `fill(field, value)` value likhta hai. Jis field mein value hai use nayi mil jaati hai. Koi bhi field kisi bhi page par bhar sakte hain.
- `form()` `field=value` wale texts ki list deta hai, fields ke alphabetical kram mein.
- `forward()` route se ek baar poochta hai aur jo page mile use kholta hai.
- `mark(name)` khule page aur poore form ka checkpoint banata hai. Naam pehle se ho to us naam ka purana checkpoint hat jaata hai, aur naya sabse baad wala hota hai.
- `goBack(name)` us checkpoint ka page kholta hai, form waisa hi jaisa tab tha. **Uske baad bane saare checkpoints hat jaate hain**; wo checkpoint khud rehta hai, isliye us par phir aa sakte ho. Aisa checkpoint na ho to `false` return karta hai aur kuch nahi badalta, warna `true`.
- `marks()` checkpoints ke naam deta hai, sabse purana pehle.

`end` aakhri page hai. Wahan `fill` aur `forward` `false` return karte hain, kuch nahi badalte aur route se nahi poochte; baaki har jagah `true` return karte hain. `mark` aur `goBack` `end` par bhi chalte hain.

`goBack` **route se kabhi nahi poochta**: raasta ab tak badal chuka ho sakta hai.

Program ginta hai ki route se kitni baar poocha gaya. Python mein method ka naam `go_back` hai.
