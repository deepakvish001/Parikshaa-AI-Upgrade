Tumhe `n` items aur phir `m` updates milte hain. Har item ek record hai jisme do fields hain: **code** (jaise `RICE` ya `DAL2`) aur **quantity**. Har update ek code aur ek badlav hai, jaise `+5` ya `-3`.

**Updates ko kram se lagao, phir har item ka code aur final quantity print karo, input wale kram me.**

- Ek update us code wale item ki quantity me `delta` jodta hai.
- Quantity **kabhi 0 se neeche nahi ja sakti**. Agar koi update use negative bana de, to **us update ko ignore karo**: quantity jaisi thi waisi rehti hai. Jo update use theek `0` kare, wo theek hai.
- Har update list ka hi koi code use karta hai, aur list ke saare codes alag hain.

Har item ko ek record ki tarah rakho: C++ me `struct Item`, Java me `static class Item`. Phir ek function likho:

- `applyUpdate(stock, code, delta)` items ki list, ek code aur ek badlav leta hai, aur matching item ko **wahin (in place)** badal deta hai. Ye kuch nahi lautata.

C++ me list reference se bhejni hogi, `vector<Item>& stock`, taaki badlav `main` tak pahunche. Starter code input padh leta hai, har update ke liye `applyUpdate` ek baar bulata hai, aur list print karta hai.
