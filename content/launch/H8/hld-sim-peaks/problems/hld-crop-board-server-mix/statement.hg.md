**Kisaanon ko fasal ke bhaav dikhane wale board ke liye sabse saste server contracts chuno.** `mix(need)` likho. Wo `{"full": f, "market": m}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai. Usme `kinds` season ke din ki kismein batata hai, `[days, wanted]` ke roop me: itne din is kism ke hain, aur `wanted` me 24 numbers hain, aise din ke har ghante me board ko kitne servers chahiye. Ek kism aam din ho sakti hai, doosri fasal katne ke thode se vyast din, yaani **harvest days**.

Server lene ke 3 tareeke hain:

- **Full contract**, `full` itne: har din ke saare 24 ghante chalta hai.
- **Market contract**, `market` itne: har din mandi ke ghanton `h` me chalta hai jahan `open <= h < close`, aur kisi ghante me nahi.
- **Ghante ke hisaab se**: kisi ghante me iske baad bhi jitne servers kam padein, utne apne aap sirf us ghante ke liye kiraye par aa jaate hain.

Simulator har kism ke din ke har ghante se guzarta hai:

1. `running` ki value `full` hoti hai; mandi ka ghanta ho to usme `market` bhi jud jaata hai.
2. `extra` ki value `wanted - running` hoti hai; ye negative aaye to 0.

Phir wo season ka bill banata hai. `D` saare dinon ki ginti hai:

- `D * full * full_price + D * market * market_price`: dono daam ek din ke hain, aur server busy ho ya na ho, lagte hain;
- uske upar har din ke har ghante ka `extra * hour_price`.

Design tab tikta hai jab ye teeno sach hon:

- `never_short`: har kism ke din ke har ghante me `extra` zyada se zyada `spare` ho, kyunki provider ke paas ghante ke hisaab se isse zyada servers khaali nahi hain;
- `deposit`: `full * full_deposit + market * market_deposit` zyada se zyada `cash` ho;
- `cost`: season ka bill zyada se zyada `budget` ho.

Ranges: `full` aur `market` 0 se 300, poore number. Ye 90,601 mix hain, har ek ke liye poora season chalana bahut zyada hai. **Jo bhi design tikta hai wo sahi hai.** Tumhare function ke neeche wale program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.hour_price`. `need.kinds` ka har ek `Kind` hai jisme `days` aur `wanted` hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai, aur `need.kinds` ki har row `[days, wanted]` hai. `{ full, market }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
