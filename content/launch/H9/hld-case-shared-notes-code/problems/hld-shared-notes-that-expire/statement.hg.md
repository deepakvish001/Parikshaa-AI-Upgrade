**Ek class `Notes` likho jo computer lab ke notes rakhe, aur har note ko uske samay par expire kare.** Kai students ek hi output paste karte hain, isliye sweep ke baad ek jaisa text ek hi baar store hona chahiye.

Texts ek **shelf** par rehte hain, jo program tumhe deta hai: `Notes(shelf)`.

- `shelf.put(text)` text store karke uska number lautata hai, har baar naya, chahe text pehle se ho.
- `shelf.get(number)` text lautata hai, ya drop ho chuka ho to `None`.
- `shelf.drop(number)` text ko phenk deta hai.

`now` seconds me hai, kabhi peeche nahi jaata. Note apne `add` se tab tak **live** hai jab tak uski expiry ka samay na aaye ya uske views khatam na hon, jo pehle ho. Theek expiry par wo live nahi rehta.

- `add(now, name, text, life, views)` ek live note banata hai jo `now + life` par expire hota hai aur `views` baar khul sakta hai; `views` 0 matlab koi limit nahi. `True` lautao. Is naam ka live note ho to kuch mat badlo, `False` lautao. Jo note live nahi, uska naam khaali hai.
- `open(now, name)` is naam ke live note ka text lautata hai aur uska ek view kharch karta hai. Aakhri view par bhi text milta hai. Aisa live note na ho to `None` lautao.
- `keep(now, name, life)` live note ki expiry `now + life` kar deta hai, jo purani se pehle ya baad me ho sakti hai. Uske views waise hi rehte hain. `True` lautao, ya aisa live note na ho to `False`.
- `sweep(now)` shelf saaf karta hai aur kuch nahi lautata. Uske baad shelf par har live note ka text theek ek baar hota hai, aur koi doosra text nahi.

Sweeps ke beech shelf par extra texts reh sakte hain, aur bekaar text pehle bhi drop kar sakte ho. Par jo note live nahi raha, use `add`, `open` aur `keep` live na maanein. Views aur expiry note ke hote hain, text ke nahi: ek jaise text wale notes ka ek doosre par asar nahi padta.

Sweeps baar baar aate hain, isliye koshish karo ki har baar saare notes na dekhne padein. Ye sirf salah hai.

**Java, C++ aur JavaScript me.**

- Jahan statement me `None` hai, wahan Java aur JavaScript me `null` hai, aur C++ me `nullopt`: C++ me `open` aur `shelf.get` `optional<string>` lautate hain.
- `shelf` ek `Shelf` hai, wahi class jo program me likhi hai; C++ me tumhe `Shelf&` milta hai.
- C++: `Shelf& shelf` ko reference ki tarah rakho, jaise constructor ko milta hai. Copy ek alag object hoga.
