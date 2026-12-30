**Ek class `TokenDesk` likho, yaani mandir ki ek desk jo darshan ke token deti hai. Koi token number kabhi dobara nahi milna chahiye, chahe desks ki bijli jaaye aur sab desks ek hi store use karein.**

Tokens ke number 1 se `limit` tak hain. Store ek number rakhta hai jo har bijli jaane par bhi bacha rehta hai: ab tak ka sabse bada **reserved** token, shuru me 0. Uski do calls hain:

- `store.read()` wo number lautata hai.
- `store.swap(old, new)` agar number ab bhi `old` hai to `new` save karke `True` lautata hai. Warna kuch nahi badalta aur `False` lautata hai.

Program har desk ke liye ek `TokenDesk(store, size, limit)` banata hai. `next()` desk ka agla token lautata hai:

1. Jab tak desk ke haath me reserved tokens hain, sabse chhota do, store ko call kiye bina.
2. Warna store padho. Agar saare `limit` tokens reserved hain, `None` lautao.
3. Nahi to padhe hue number ke baad ke agle `size` tokens reserve karo, ya kam bache hon to jitne bache hain. Reservation tabhi gina jaata hai jab `swap` `True` lautaye. `False` par koi doosri desk tez nikli: step 2 par wapas jao.

Tabhi reserve karo jab visitor ko token chahiye aur desk ke paas ek bhi na ho, usse pehle kabhi nahi.

Desk ki bijli jaaye to uska object khatam ho jaata hai aur program naya banata hai. Jo tokens uske haath me the wo kho jaate hain: aise **gaps chalte hain**. Bijli `swap` ke beech me bhi ja sakti hai, number save hone se theek pehle ya theek baad: tab `swap` ek error raise karta hai. Use catch mat karo.

Jo `next()` 50 se zyada store calls kare, `read` aur `swap` milakar, program use rok deta hai.

**Java, C++ aur JavaScript me.**

- `None` ki jagah `next()` Java (type `Integer` hai) aur JavaScript me `null` lautata hai, aur C++ (type `optional<int>` hai) me `nullopt`.
- Java aur C++ me `store.read()` ek `int` lautata hai, aur `store.swap` `true` ya `false`.
- C++: saare desks ka ek hi store hai, isliye use reference, `Store&`, ki tarah rakho, copy ki tarah nahi.
- C++: `Store& store` ko reference ki tarah rakho, jaise constructor ko milta hai. Copy ek alag object hoga.
