Ek kitaab ki dukaan courier se parcel ka label maangti hai. Courier use background mein banata hai, isliye dukaan ke program ko baar baar poochna padta hai: "Ban gaya?" Pehle wo har second poochta tha, aur courier ne dukaan ko block kar diya. Ab use dheere dheere kam poochna hai, par packing wala bhi bekaar mein khada na rahe.

**`wait_for_label(courier, first, top, patience)` likho.** `courier` tumhe diya gaya hai:

- `courier.ask()` `"queued"`, `"making"`, `"ready"` ya `"failed"` lautata hai. Poochne mein time nahi lagta.
- `courier.now()` shuru se ab tak ke seconds deta hai.
- `courier.sleep(s)` `s` second rukta hai.

Turant poocho, second 0 par. `"ready"` aur `"failed"` aakhri hain: wahi shabd return karo. Kisi aur jawab ke baad ruko, phir poocho:

- Pehla wait `first` second ka hai. Har agla wait pichhle ka double hai, par `top` se zyada kabhi nahi.
- Jab jawab **pichhle jawab se alag** ho, to kaam aage badh raha hai: agla wait phir se `first` hai, aur wahan se double hota hai.
- Second `patience` ke aage kabhi mat ruko. Agar agla wait uske baad khatam hota, to sirf theek `patience` tak ruko, ek aakhri baar poocho aur wo jawab return karo, jo bhi ho. Jo sawaal second `patience` par poocha jaaye, wahi aakhri hai.
