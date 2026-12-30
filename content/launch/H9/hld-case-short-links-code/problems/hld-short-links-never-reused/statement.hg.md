**Ek class `Links` likho jo bijli company ke bills ko chhote codes de aur unhe phir khole.** Codes kaagaz par chhapte hain, isliye purana code kabhi naye bill par nahi jaana chahiye.

Program ek `Links(draw, length)` banata hai. `draw(n)` `n` characters ka agla random code lautata hai; har call par agla code nikal jaata hai, isliye tabhi call karo jab code chahiye. `now` seconds me hai, kabhi peeche nahi jaata.

- `create(now, request, target, life, name)` naye link ka code lautata hai. Link `now` se lekar `now + life` se theek pehle tak khulta hai.
- `open(now, typed)` link khula ho to uska target lautata hai, code diya gaya tha par samay khatam hai to `"gone"`, aur wo code kabhi diya hi nahi gaya to `"unknown"`.

**Saaf roop.** Saaf roop me saare letters capital hote hain, phir `O` ka `0`, aur `I` aur `L` ka `1` ban jaata hai. Codes saaf roop me rakhe aur lautaye jaate hain, aur `typed` ko bhi saaf karke dekho. `draw` ka code pehle se saaf hai.

**Jab `name` `None` ho,** to abhi ki lambai ka code draw karo, jo `length` se shuru hoti hai. Wo code pehle kabhi diya ja chuka ho to draw fail hai: phir se draw karo. Lagataar 3 draws fail hon to abhi ki lambai 1 badhao, ginti 0 karo, aur draw karte raho. Har `create` me ginti 0 se shuru hoti hai, par nayi lambai baad ki saari calls me rehti hai.

**Jab `name` text ho,** to uska saaf roop hi code hai. Kuch draw nahi hota, aur naam kitna bhi lamba ho, abhi ki lambai wahi rehti hai. Wo code pehle kabhi diya ja chuka ho to `None` lautao: ye naam nahi mil sakta.

**Diya gaya** matlab kisi bhi link ko, draw se ya naam se, khula ho ya khatam. Target ek ho tab bhi alag requests ke link alag hote hain.

**Repeat.** Billing job request phir bhej sakta hai. `request` pehle dekhi ho to bas pehli baar wala jawab lautao, chahe wo `None` tha ya link khatam ho chuka ho. Na link banao, na draw karo, na purane link ka samay badhao. Tab baaki values ignore karo.

**Java, C++ aur JavaScript me.**

- `None` ki jagah, `name` ho ya `create` ka jawab, Java aur JavaScript me `null` hai. C++ me `nullopt` hai: `name` aur jawab `optional<string>` hain.
- `draw` C++ aur JavaScript me ek function hai: `draw(n)` call karo. Java tumhe ek `Source` deta hai: `source.draw(n)` call karo.
- C++: `draw` ko apni class ka field banao, reference nahi. Wo wahin se aage chalta hai jahan ruka tha.
