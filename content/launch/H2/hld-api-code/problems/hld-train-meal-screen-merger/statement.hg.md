**Function `screen(fields, needs, deadline, call)` likho jo train food app ki ek screen ko zyada se zyada teen services se deadline tak bhare, saare jawab aaye hon ya nahi.**

- `fields` me wo hai jo screen dikhati hai, bina dohraav ke. `trip.station` me `trip` service hai aur `station` naam.
- `needs` ek dict hai. `{"kitchen": "trip.station"}` kehta hai ki `kitchen` ko tabhi call karte hain jab `trip.station` ki value haath me ho. Baaki services ko kuch nahi chahiye. Needs ki chain ban sakti hai, gol chakkar kabhi nahi.
- `call(service, names, given)` service se poochta hai aur turant `(ms, data)` lautata hai: `ms` (kam se kam 1) jawab me lagne wala samay hai, aur `data` har naam ki value wali dict hai, ya service fail hui to `None`. `given` zaroori value hai, ya `None`.

**Calls.** Har service ko zyada se zyada ek baar call karo, aur usse jo naam chahiye un sab ki list usi call me do, har naam ek baar, kisi bhi kram me. Screen par dikhne wale naam chahiye, aur jis service ko call karna hai uske liye zaroori field bhi. Kisi aur service ko call mat karo. Services saath-saath kaam karti hain: jis service ko kisi value ki zaroorat nahi wo samay 0 par shuru hoti hai, baaki har service tab jab uski zaroori value aa jaaye.

**Kaaran.** Theek deadline par aaya jawab bhi maana jaata hai. Uske baad aaya jawab ya failure `late` hai. Deadline tak aayi failure `failed` hai. Agar zaroori value deadline se pehle nahi aati (theek deadline par aana bhi der hai), to service ko call mat karo: wo `skipped` hai.

**Ek dict lautao:**

- `data`: sirf `fields` ke fields, usi kram me, har ek apni value ya `None` ke saath.
- `why`: bina value wale har field ke liye `late`, `failed` ya `skipped`.
- `partial`: `why` me koi entry ho to `True`, warna `False`.
- `ms`: wo samay jab tak har call ka jawab ya failure aa chuka ho; koi call late ho to `deadline`.

**Java, C++ aur JavaScript me.**

- Java: `screen` `Merger` ka static method hai. Service se `services.call(service, names, given)` likhkar poocho; wo `Answer` lautata hai jisme `answer.ms()` aur `answer.data()` hain.
- C++: `call(service, names, given)` `Answer` lautata hai jisme `answer.ms` aur `answer.data` hain. Jo `data` tum lautate ho wo field aur value ki jodiyon ki list hai.
- Java aur C++: har value string hai, number bhi. `Screen` lautao; Java me uska `data` `LinkedHashMap` ho, taaki kram bana rahe.
- JavaScript: `call` `[ms, data]` array lautata hai. `needs` aur dono `data` objects hain; `{ data, why, partial, ms }` lautao.
- `None` Java aur JavaScript me `null` hai, aur C++ me `nullopt`: `given` ke liye, fail hui service ke `data` ke liye aur bina value wale field ke liye.
