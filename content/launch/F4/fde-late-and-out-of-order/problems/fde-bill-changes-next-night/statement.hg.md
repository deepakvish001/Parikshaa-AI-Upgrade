Har raat har truck aur din ke wo open minutes bhejo jo naye hain ya jinhe sudhaarna hai.

Ek fish exporter tab kam paise deta hai jab refrigerated truck ka darwaza der tak khula rahe. Kuch door events ek raat ya ek hafte baad aate hain, isliye bill par 40 minute the jahan driver ki kitaab mein 10 hain.

**Class `Bills` likho.** Shuru mein wo khaali hai. `night(locked, events)` har raat ek baar call hota hai aur bhejne wali lines return karta hai. Event ek dict hai: `truck`, `day` (poora number), us din ka `minute` (0 se 1439) aur `door`, `"open"` ya `"shut"`. Events kisi khaas kram mein nahi, aur wahi event dobara aa sakta hai.

**Ek truck ke ek din ke open minutes**, uske ab tak ke saare events se, `minute` ke kram mein: din band darwaze se shuru hota hai. Darwaza `"open"` se agle `"shut"` tak khula hai, ya minute `1440` tak agar wo na aaye. Khule par `"open"` aur band par `"shut"` kuch nahi badalte.

**Lines.** Din `locked` tak ke bill, us din ko mila kar, bhare ja chuke hain. Har us truck aur din ke liye jiska aaj raat event aaya, open minutes ko ab tak ke bill se milao:

- Din `locked` ke **baad**: abhi tak kuch bill nahi hua, ya minutes alag hain, to `{"day", "truck", "kind": "total", "version", "minutes"}` bhejo. `minutes` poora naya total hai, jo purane ki jagah leta hai. `version` is truck aur din ki pehli line ke liye 1 hai, phir 2, 3, … Pehla total 0 ho tab bhi bhejo.
- Din `locked` **tak**: minutes alag hain to `{"day", "truck", "kind": "extra", "minutes"}` bhejo, sirf **farak** ke saath, jo zero se neeche ho sakta hai. Ab tak ka bill matlab aakhri total aur uske baad ke saare extras, ya 0 agar kuch tha hi nahi.
- Kuch nahi badla: koi line nahi.

**Lines ko `day` se, phir `truck` se sort karke return karo.** `locked` kabhi ghat-ta nahi.
