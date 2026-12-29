Model ke bina jawab do: bag par fit hone wala pehla rule dhoondho aur uska sentence bharo.

Airline ke model providers band the, aur uski bag chat sirf "Error" bolti rahi. Bag desk ne rules ki ek sheet likhi hai: kis tarah ke bag par kaunsa sentence bhejna hai.

**`rule_answer(rules, bag)` likho.** `bag` fields ka dict hai. Rule ek dict hai jisme `"name"`, `"when"` aur `"say"` hain. Rule tab fit hota hai jab dono baatein sach hon:

1. **`when` ki har shart poori ho.** `when` bag ke field se batata hai ki wahan kya chahiye: ek value, ya values ki list jisme se koi bhi ek chalegi, ya `None`, yaani wahan **koi** value na ho.
2. **`say` ki har jagah bhari ja sake.** Jagah matlab braces mein field ka naam, jaise `{city}`. Kisi ek ke liye bhi bag mein value na ho to rule fit nahi hota.

Bag mein field ki value tab nahi hai jab field gayab ho ya `None` ho. Number `0` ek value hai.

Har jagah bag ki value jaisi hai waisi bharo, chahe us value mein khud braces hon.

Aakhri rule ka `when` khaali hai aur usme koi jagah nahi hai, isliye ek rule hamesha fit hota hai.

**Upar se pehla rule jo fit ho, uske liye `{"rule": its name, "text": the filled sentence}` return karo.**
