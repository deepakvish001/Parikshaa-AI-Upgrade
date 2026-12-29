**`Scheduler` class likho**, jo jobs ko time par chalata hai, zaroori wale pehle, aur tasks ko doosron ka intezaar karne deta hai.

Program ke jobs diye hue interface `Job` ko implement karte hain: `run(now)` kaam theek hua to true return karta hai, warna false.

`Scheduler()` khaali shuru hota hai:

- `add(name, priority, start, every, job)` ek task jodta hai jo time `start` par due hai. `every` = `0` ho to ek baar chalta hai, warna baar baar. True return karta hai, ya false jab naam liya hua ho; tab kuch nahi badalta. Task aakhri run ke baad bhi apna naam rakhta hai, jab tak cancel na ho.
- `runAfter(name, other)`: task `name` tab tak nahi chal sakta jab tak `other` kam se kam ek baar theek se na chala ho. Ye pehle hi ho chuka ho to rukna nahi hai. False return karta hai aur kuch nahi badalta jab koi naam anjaan ho, ya jab tasks ek doosre ka **gol chakkar mein** intezaar karne lagein, lamba chakkar ho ya task khud apna. Warna true, wahi jodi dobara ho tab bhi. Chakkar ke liye ye saare links gine jaate hain, chahe `other` theek se chal chuka ho.
- `cancel(name)` task hata deta hai. Jo uska intezaar kar rahe the, ab nahi karte. True return karta hai, ya false jab naam anjaan ho.
- `runDue(now)` tasks ko ek ke baad ek chalata hai jab tak koi chal na sake, aur unke naam chalne ke kram mein return karta hai.

Task **chal sakta hai** jab uska due time `now` ya usse pehle ho aur jiska wo intezaar karta hai usme se kuch baaki na ho. Jo chal sakte hain unme se sabse badi priority wala lo, phir sabse pehle ka due time, phir jo pehle joda gaya. **Har run ke baad phir se chuno**, kyunki ruka hua task ab khul gaya ho sakta hai.

Run ke baad, theek ho ya fail, `every` = `0` wala task khatam hai. Baaki koi bhi `now + every` par phir due hai, chahe kitna bhi late chala ho. Jo task ek baar theek se chala wo waisa hi maana jaata hai, baad ka run fail ho tab bhi.

Job chalte chalte usi scheduler par `add` call kar sakta hai. Naya task usi `runDue` mein hissa leta hai.

Python mein: `run_after`, `run_due`.
