Ek fish exporter tab kam paise deta hai jab refrigerated truck ka darwaza der tak khula rahe. Har raat ek job har truck aur din ke **open minutes** exporter ke billing system ko bhejta hai. Ghat wali sadak par network nahi hota, isliye kuch door events ek raat ya ek hafte baad aate hain. Job har din ko ek hi baar bhejta tha, phir kabhi nahi, aur exporter ko bill par 40 minute mile jahan driver ki kitaab mein 10 hain.

**Class `Bills` likho.** Shuru mein wo khaali hai. `night(locked, events)` har raat ek baar call hota hai aur bhejne wali lines return karta hai. Har event ek dict hai: `truck`, `day` (poora number), us din ka `minute` (0 se 1439) aur `door`, `"open"` ya `"shut"`. Events kisi khaas kram mein nahi hain, aur wahi event dobara aa sakta hai.

**Ek truck ke ek din ke open minutes**, uske ab tak ke saare events se, `minute` ke kram mein: din shuru hote waqt darwaza band hai. Wo `"open"` se agle `"shut"` tak khula hai. Khule hue par `"open"` aur band par `"shut"` kuch nahi badalte. Agar ant mein bhi khula hai, to minute `1440` tak ginta hai.

**Lines.** `locked` tak ke saare dino ke bill, us din ko mila kar, bhare ja chuke hain. Har us truck aur din ke liye jiska aaj raat koi event aaya, uske open minutes ko ab tak bill kiye hue se milao:

- Din `locked` ke **baad** ka: agar abhi tak kuch bill nahi hua, ya minutes alag hain, to `{"day", "truck", "kind": "total", "version", "minutes"}` bhejo. `minutes` poora naya total hai, aur wo purane ki jagah leta hai. `version` is truck aur din ki pehli line ke liye 1 hai, phir 2, 3, … Pehla total 0 ho tab bhi bhejo.
- Din `locked` **tak** ka: wo total ab badal nahi sakta. Agar minutes bill kiye hue se alag hain, to `{"day", "truck", "kind": "extra", "minutes"}` bhejo jisme sirf **farak** ho; wo zero se neeche ho sakta hai. Ab tak ka bill matlab aakhri total aur uske baad ke saare extras, ya 0 agar kuch tha hi nahi.
- Kuch nahi badla to koi line mat bhejo.

Lines ko `day` se, phir `truck` se sort karke return karo. `locked` kabhi ghat-ta nahi.
