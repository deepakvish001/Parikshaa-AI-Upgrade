Kite festival club mein ek base object `Kite` hai. Har nayi kite type kisi parent type ke neeche latakti hai aur udne ka tareeka ya naam badal sakti hai, aksar pehle parent se poochkar.

**Teen functions likho.**
- `extend(parent, methods)` ek nayi type deta hai: aisa object jiska prototype `parent` ho aur `methods` uski apni properties hon.
- `make(type, fields)` nayi kite deta hai jiska prototype `type` ho aur `fields` uski apni properties hon.
- `superCall(home, self, name, ...args)` method `name` ka wo version chalata hai jo `home` ke **upar** milta hai (yaani us type ke upar jahan chal raha method likha hai), `this` = `self` ke saath, aur uska result deta hai.

Kites banne ke baad bhi types badalti hain: methods judte, badalte ya delete hote hain. Har kite ko badlaav turant dikhna chahiye.

Base `Kite`, types ke methods aur printing likhe hue hain.
