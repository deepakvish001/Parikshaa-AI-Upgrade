**Ek class `NewServer` likho, yaani wo naya server jis par gas agency ka ek shard move hota hai, jabki log cylinder book karte rehte hain.**

Row ek booking hai: `key` (poora number) aur `value` (cylinders). Purana server har change ko, put ho ya delete, number deta hai: 1, 2, 3 aur aage. Delete aisi key ka bhi ho sakta hai jiski koi row nahi.

- **Copy.** Purana server apni rows page by page padhta hai, jaisi wo us pal hain. Page baad me land hota hai; pages kisi bhi kram me land hote hain, kuch do baar.
- **Catch up.** Start ke baad ka har change message ki tarah bhi bheja jaata hai. Messages kisi bhi kram me aate hain, kuch do baar, kuch sirf maangne par.
- **Switch.** Purana server rukta hai. Jab koi change missing na ho, naya server kaam sambhaal leta hai. Baad ke changes seedhe uske paas aate hain, agle numbers ke saath.

Program ek `NewServer(start)` banata hai; `start` move se pehle ke aakhri change ka number hai.

- `page(rows)`: ek page land hota hai, `(key, number, value)` ki list. `number` wo change hai jisne ye value likhi.
- `change(number, key, value)`: ek message ya, switch ke baad, seedha change. Delete ke liye `value` `None` hai.
- `missing(last)`: purana server change `last` par ruk gaya. `start + 1` se `last` tak ke wo saare numbers sorted lautao jo `change` se nahi aaye. Jo number sirf page me dikha, wo ab bhi missing hai.
- `rows()`: sirf switch ke baad call hota hai. `(key, value)` ki list lautao, key se sorted.

Switch ke baad bhi purane pages aur messages phir aa sakte hain. `rows()` theek wahi ho jo saare changes apne numbers ke kram me karne par bachta hai: koi row na khoye, koi wapas na aaye.

**Java, C++ aur JavaScript me.**

- Java aur C++: `page` ko `Row` ki list milti hai, jisme `key`, `number` aur `value` hain. `rows` `Booking` ki list lautata hai, jisme `key` aur `value` hain.
- Delete ho to `change` ko `value` me `null` (Java, type `Integer`) ya `nullopt` (C++, type `optional<int>`) milta hai.
- JavaScript: `page` ko ek array milta hai, jiska har item array `[key, number, value]` hai. `rows` bhi array lautata hai, jiska har item `[key, value]` hai. Delete ho to `value` `null` hai.
