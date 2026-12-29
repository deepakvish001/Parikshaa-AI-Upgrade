**`Thermometer`, `Plug`, `DimLight` aur `SwitchPanel` dobara likho**, taaki device ke paas sirf wahi roles hon jo wo nibhata hai, aur panel ko unme se bas ek chahiye ho.

Aaj saare devices `Device` ke bachche hain, jo sab kuch kar sakta hai, aur panel sirf `Device` leta hai. Naya device jo sirf on-off ho sakta hai, usme fit nahi hota.

Teen chhote interface diye hue hain:

- `Readable`: `read()` ek poora number return karta hai.
- `Switchable`: `turnOn()`, `turnOff()`, `isOn()`.
- `Dimmable`: `setLevel(level)`, jahan `level` 0 se 100 tak hai.

Devices:

- `Thermometer(degrees)` ko sirf padh sakte hain: `read()` `degrees` return karta hai.
- `Plug()` ko sirf on-off kar sakte hain. Shuru mein off hai.
- `DimLight()` ke paas teeno roles hain. Shuru mein off hai aur level 100 yaad rakhta hai.
  - `setLevel(level)` 1 se 100 tak ho to ye level yaad rakhta hai aur light on karta hai. `setLevel(0)` use off karta hai, aur yaad kiya hua level bana rehta hai.
  - `turnOn()` yaad kiya hua level wapas laata hai. `read()` light on ho to level return karta hai, off ho to `0`.

`SwitchPanel()` har us cheez ke saath chalta hai jo `Switchable` hai:

- `attach(device)` device ko agla button deta hai aur uska number return karta hai: 1, 2, 3 aur aage. Ek device ke kai button ho sakte hain.
- `press(button)` device on ho to off karta hai, warna on. Wo nayi haalat return karta hai, `on` ya `off`, aur aisa button na ho to `no-button`.
- `allOff()` un devices ko off karta hai jo on hain, aur return karta hai ki wo kitne the.

Devices **panel ke bina bhi on-off hote hain**. Isliye panel ko haalat device se hi poochni hogi.

Program ke paas apna ek device hai, `Fan`, jo sirf `Switchable` hai aur `turnOn` aur `turnOff` ki calls ginta hai. `press` unme se theek ek ko ek baar call karta hai. `allOff` us device par `turnOff` kabhi call nahi karta jo pehle se off hai.

JavaScript mein device ek role tab nibhata hai jab uske paas wo methods hon. `Device` ko tum hata sakte ho. Python mein methods `turn_on`, `turn_off`, `is_on`, `set_level` aur `all_off` hain.
