Ek hotel group apne saare hotels ke liye ek hi helper chalata hai, tools ke ek hi catalog ke saath. Pahaad wale hotel mein spa nahi hai. City hotel ne Monday ko dopahar baarah baje `bill.refund` band kar diya, par jo chat gyarah baje shuru hui thi usne ek baje phir bhi refund de diya: model ko tool chat ki shuruaat se yaad tha.

**Class `ToolGate` likho.**

- `ToolGate(catalog)`: `catalog` `{"name": ..., "needs": [...]}` ki list hai. `needs` mein wo rights hain jo is tool ke liye insaan ke paas hone chahiye.
- `change(hotel, on, off)`: ab se is hotel ki ye do lists hain, aur purani khatam. Pehle `change` se pehle hotel ke paas koi tool nahi hota.
- `offer(hotel, rights)`: un tools ke sorted naam return karta hai jo in rights wala insaan is hotel mein **abhi** use kar sakta hai. Model ko sirf yahi dikhte hain.
- `call(hotel, rights, name)`: agar ye insaan is hotel mein **abhi** ye tool use kar sakta hai to `"run"`, warna `"not_available"`. Jo tool hai hi nahi use bhi yahi jawab milta hai, taaki kisi ko pata na chale ki doosre hotels ke paas kya hai.

Insaan tool tab use kar sakta hai jab teeno baatein sach hon:

1. `on` ki koi entry naam par baithti hai.
2. `off` ki **koi bhi** entry naam par nahi baithti. `off`, `on` se zyada strong hai.
3. Insaan ke paas `needs` ka **har** right hai.

Entry ya to tool ka poora naam hai, ya ek group jaise `bill.*`, jo un saare naamon par baithta hai jo `bill.` se shuru hote hain (dot ke saath), ya akela `*`, jo har naam par baithta hai. Entry aise tool ka naam bhi le sakti hai jo catalog mein nahi hai; uska koi asar nahi hota.
