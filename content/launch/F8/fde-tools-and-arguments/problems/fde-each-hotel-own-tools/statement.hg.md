**Class `ToolGate` likho: wo tay karti hai ki chat helper har hotel mein abhi kaunse tools use kar sakta hai.**

Ek hi helper poore hotel group ke liye hai. Ek hotel ne dopahar baarah baje `bill.refund` band kiya, par pehle se chal rahi chat ne ek baje phir bhi refund de diya.

- `ToolGate(catalog)`: `catalog` `{"name": ..., "needs": [...]}` ki list hai. `needs` mein wo rights hain jo is tool ke liye insaan ke paas hone chahiye.
- `change(hotel, on, off)`: ab se is hotel ki purani lists ki jagah ye do lists hain. Pehle `change` se pehle hotel ke paas koi tool nahi hota.
- `offer(hotel, rights)`: un tools ke **sorted naam return karta hai** jo in rights wala insaan is hotel mein **abhi** use kar sakta hai.
- `call(hotel, rights, name)`: agar ye insaan is hotel mein **abhi** ye tool use kar sakta hai to **`"run"` return karta hai, warna `"not_available"`**, us tool ke liye bhi jo hai hi nahi.

Insaan tool tab use kar sakta hai jab teeno baatein sach hon:

1. `on` ki koi entry naam par baithti hai.
2. `off` ki **koi bhi** entry naam par nahi baithti. `off`, `on` se zyada strong hai.
3. Insaan ke paas `needs` ka **har** right hai.

Entry inme se ek hai:

- tool ka poora naam; wo catalog mein na ho to uska koi asar nahi;
- group jaise `bill.*`, jo un saare naamon par baithta hai jo `bill.` se shuru hote hain (dot ke saath);
- akela `*`, jo har naam par baithta hai.
