Courier se parcel ka label poochte raho, dheere dheere kam baar, jab tak wo ready na ho ya sabr khatam na ho.

Courier label background mein banata hai. Kitaab ki dukaan ka program har second poochta tha aur block ho gaya, par packing wala bhi bekaar mein khada na rahe.

**`wait_for_label(courier, first, top, patience)` likho.** `courier` tumhe diya gaya hai:

- `courier.ask()` `"queued"`, `"making"`, `"ready"` ya `"failed"` lautata hai. Poochne mein time nahi lagta.
- `courier.now()` shuru se ab tak ke seconds deta hai.
- `courier.sleep(s)` `s` second rukta hai.

Rules:

1. Turant poocho, second 0 par. `"ready"` aur `"failed"` aakhri hain. Kisi aur jawab ke baad ruko, phir poocho.
2. Pehla wait `first` second ka hai. Har agla wait pichhle ka double hai, par `top` se zyada kabhi nahi.
3. Jawab **pichhle jawab se alag** ho to agla wait phir se `first` hai, aur wahan se double hota hai.
4. Agla wait second `patience` ke baad khatam hota ho to theek `patience` tak hi ruko. Second `patience` wala sawaal aakhri hai.

**Aakhri jawab return karo, jo bhi ho.**
