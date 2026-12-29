**`compare(table, listing)` likho**: hamari workers ki table ko **ek site** ki poori list se milao, aur batao kaun naya hai, kaun wapas aaya, kaun chala gaya.

Ek staffing client ka system kabhi nahi kehta ki "ye worker chala gaya"; wo bas aisi lists bhejta hai, ek baar mein ek site ki. Hamari pehli koshish ne doosri sites ke workers, hamare office ke type kiye helpers, aur list ke raaste mein hote juda ek aadmi "hata" diye.

`listing` mein `site`, `made_at` (list kis minute par likhi gayi) aur `codes` hain. `table` ki row mein hai:

- `site` aur `code`: do sites par ek hi code do alag log hain;
- `by_hand`: `true` jab worker ko hamare office ne type kiya. Ye codes client ki lists mein kabhi nahi hote;
- `saved_at`: humne ye row aakhri baar kis minute par likhi;
- `gone`: `true` jab worker par "chala gaya" ka nishaan hai.

**Codes ki teen lists ka dict return karo**, har code ek hi baar, kram koi bhi:

- `new`: list ke wo codes jinki is site par koi row nahi;
- `back`: list ke wo codes jinki is site wali row par `gone` ka nishaan hai;
- `gone`: is site ki un rows ke codes jin par nishaan nahi hai aur jo list mein nahi hain.

Haath se type ki hui row kisi list mein nahi jaati. `made_at` ke **baad** save hui row bhi nahi, kyunki use list se zyada pata hai; theek `made_at` par save hui row ko baaki jaisa dekho. `table` ko mat badlo.
