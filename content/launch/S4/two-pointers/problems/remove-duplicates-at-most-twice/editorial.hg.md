## Samasya

**Ration card numbers ki ek sorted list `c[1..n]` di hai. List ko usi jagah dobara likhkar har card number ko zyada se zyada 2 baar rakho, asli order me. `k`, rakhi gayi entries ki ginti, print karo aur pehli `k` entries.**

```
Input:
9
2041 2041 2041 2055 2055 2063 2063 2063 2063

Output:
6
2041 2041 2055 2055 2063 2063
```

Card 2041 ki 3 entries hain, to 1 katti hai. Card 2055 ki theek 2 hain aur dono rehti hain. Card 2063 ki 4 hain, to 2 katti hain. `9 - 1 - 2 = 6` entries rehti hain.

## Samasya samjho

Turant code par mat koodo. Jis chhote statement me "in place" shabd ho, use dheere padhna chahiye, to chalo use key hisson me todte hain.

- **List sorted hai.** 1 card ki saari entries 1 block me saath khadi hain. Yahi "ab tak ki copies gino" ko aasaan banata hai.
- **Har card par zyada se zyada 2.** 1 entry wala card use rakhta hai. 2 wala dono rakhta hai. 5 wala 2 rakhta hai aur 3 khota hai.
- **Order wahi rehta hai.** Rakhi gayi entries usi order me aati hain jaise input me. Input sorted hai, to output bhi sorted hai.
- **In place.** Sunita wahi register upar se dobara likhti hai. Code me: hum wahi array overwrite karte hain, aur jawab uske pehle `k` cells hain. Doosre array ki zaroorat nahi. **Yahi zaroori hissa hai**, kyunki jis array ko hum abhi padh rahe hain usi me likhna wahi jagah hai jahan classic bug chhupta hai.
- **Hum `k` aur pehli `k` entries print karte hain.** Position `k` ke baad array me kya bacha, isse fark nahi padta.

> **Note:** Interview me "in place" ka matlab aksar O(1) extra memory hota hai, aur interviewer dekhega ki tum kya lautate ho: aksar nayi lambai, jisme array ke pehle `k` cells jawab rakhte hain. Poochho ki `k` ke baad ke cells me kya hona chahiye; aksar jawab hota hai "kuch bhi".

Hal ka dhaancha, hal jaane se pehle:

```
read n and c[1..n] -> compact c in place, keeping each value at most 2 times -> print k and c[1..k]
```

### Input ke sawaal

- Kitni entries? **1 se 4 · 10^5 tak.** 1 entry par kuch nahi kat sakta.
- Card number kitna bada? **1 se 10^9 tak.** Ye `int` me aata hai; phir bhi hum C++ aur Java me 64-bit variables use karte hain, jiska yahan koi kharcha nahi.
- Sorted? **Haan, non-decreasing:** repeats ek doosre ke paas hain.
- Kya ek card kai baar aa sakta hai? **Haan,** saari `n` entries tak ek hi card ki ho sakti hain.

### Output ke sawaal

- Kitni lines? **Theek 2:** `k`, phir `k` numbers. Doosri line ke numbers single spaces se alag hain, to line dhyaan se banao: pehle ko chhodkar har number se pehle ek space.
- Kya `k` 0 ho sakta hai? **Nahi.** Har card apni pehli entry rakhta hai, to `k ≥ 1`.
- `k` kitna bada ho sakta hai? **`n` tak,** jab koi card 3 baar nahi aata. Tab output phir se poora input hai, aur dono bade hain, to output 1 string me banana chahiye, number by number print nahi.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se hal karte hain.

**Example 1:** Sample 1, `2041 2041 2041 2055 2055 2063 2063 2063 2063` → `6`, `2041 2041 2055 2055 2063 2063`.

**Kyun ye example?** Isme 3 entries wala card hai (1 katti), theek 2 wala card hai (koi nahi katti) aur 4 wala card hai (2 katti), to har tarah ka block dikhta hai. Aur 3 ke block ke theek baad theek 2 ka block classic in-place bug ka jaal hai, jaisa hum dekhenge.

**Example 2:** Sample 2, `15 16 17 18` → `4`, `15 16 17 18`.

**Kyun ye example?** Kuch nahi katta. Hal ko pehle se theek list ko kharaab nahi karna chahiye.

**Example 3:** Sample 3, `7 7 7 7 7` → `2`, `7 7`.

**Kyun ye example?** 1 card poori list bhar deta hai. Lagbhag sab kuch kat jaata hai, aur lambi list ke liye jawab sabse chhota hai.

**Example 4:** `1 1 1 2 2 3` → `5`, `1 1 2 2 3`.

**Kyun ye example?** Ye sabse chhoti list hai jo "2 jagah peeche ke input se compare karo" wala bug todti hai. 3 ka block, phir theek 2 ka block.

Chalo index 0 se shuru karte hain aur Example 1 haath se karte hain, jaise Sunita pencil se karti hai: har entry padho, aur use rakho jab tak card ki pehle se 2 rakhi entries na hon.

- Entry 0, 2041: abhi koi entry nahi rakhi. **Rakho.** Rakhi: `2041`.
- Entry 1, 2041: 2041 ki 1 entry rakhi hai. **Rakho.** Rakhi: `2041 2041`.
- Entry 2, 2041: 2041 ki pehle se 2 hain. **Kaato.**
- Entry 3, 2055: 0 rakhi. **Rakho.** Rakhi: `2041 2041 2055`.
- Entry 4, 2055: 1 rakhi. **Rakho.**
- Entry 5, 2063: 0 rakhi. **Rakho.**
- Entry 6, 2063: 1 rakhi. **Rakho.** Rakhi: `2041 2041 2055 2055 2063 2063`.
- Entry 7, 2063: 2 rakhi. **Kaato.**
- Entry 8, 2063: 2 rakhi. **Kaato.**

6 entries rahin. Humein kaise pata tha ki "2041 ki pehle se 2 hain"? Kyunki list sorted hai, 2041 ki rakhi copies rakhi list ki aakhri entries hain. Humein sirf rakhi list ka ant dekhna tha.

Observations:

- **Rakhi list bhi sorted hai.** Wo ek sorted list ka hissa hai, order me liya hua.
- **To jab hum kisi card ko padh rahe hain, rakhi list me us card ki copies uske ant me hain.**
- **"Card ki pehle se 2 rakhi copies hain" ka matlab: ant se 2 jagah peeche ki rakhi entry yahi card hai.** Agar aakhri se pehle wali rakhi entry `c[i]` ke barabar hai, to aakhri bhi (wo sorted order me, barabar values ke beech hai), to 2 hain.
- **Humein 2 jagah se zyada peeche kabhi nahi dekhna.** Isiliye `O(1)` extra memory kaafi hai.

### Brute force

Saada idea "kaato" shabd ke peeche chalta hai: list par chalo, aur jab koi entry teesri copy ho, use hatao, khaali jagah band karke.

```
i = 2
while i < size:
    if c[i] == c[i - 2]: erase c[i], shifting everything after it 1 place left
    else: i += 1
```

Yahan `c[i - 2]` use karna surakshit hai, kyunki `i` se pehle kuch kabhi nahi badalta: erase sirf `i` ke baad ka hissa khiskaata hai. Ye sahi hai: erase ke baad `c[i]` agli entry hai aur unhi 2 rakhi entries se check hoti hai.

Ye kitna dheema hai? 1 erase baad ki saari entries khiskaata hai, `n` moves tak. Agar lagbhag har entry katti hai, jaise `7 7 7 ... 7` me, to shuru ke paas lagbhag `n` erases hain, har ek lagbhag `n` entries khiskaata hai: lagbhag `n^2 / 2` moves. `n = 4 · 10^5` ke liye ye `8 · 10^10` moves hain. `vector::erase` ke peeche ki tez memory copy ke saath bhi hamara C++ version lagbhag 20 seconds leta hai, 1 second ki limit ke saamne.

Sirf saari barabar list hi nuksaan nahi karti. 1 se 300 tak ke 2 · 10^5 card numbers ki random sorted list par lagbhag 2 · 10^5 - 600 entries katti hain, zyaadatar shuru me, aur har erase phir bhi zyaadatar list khiskaata hai: wahi quadratic kharcha. Erase loop ke liye sirf wahi lists tez hain jahan lagbhag kuch nahi katta, isiliye jo hal "samples par chalta hai" wo bhi hidden tests me fail ho sakta hai.

Barbaadi kahan hai? Har rakhi entry baar-baar khiskaayi jaati hai, apne se pehle ke har erase ke liye ek baar. Par har rakhi entry ki theek 1 aakhri jagah hai. Agar use seedhe wahan rakhein, to har entry zyada se zyada ek baar khiskegi.

### Optimal

**Ek hi disha me chalne wale 2 pointers** use karo:

- tez pointer `i` har entry padhta hai, 1-1 karke;
- dheema pointer `w` dobara likhe register ki agli khaali line hai. Cells `c[0..w-1]` ab tak ki rakhi entries hain.

Har `i` ke liye:

```
if w < 2 or c[i] != c[w - 2]:
    c[w] = c[i]
    w += 1
```

Pehli 2 entries hamesha rehti hain (`w < 2`). Uske baad `c[i]` rehti hai jab tak 2 jagah peeche ki rakhi entry, `c[w - 2]`, wahi card na ho. Ant me `k = w`.

**Ye sahi kyun hai?** Hum ek invariant rakhte hain: har step se pehle `c[0..w-1]` ab tak padhi entries `c[0..i-1]` ka theek jawab hai, yaani unke har card ko zyada se zyada 2 baar, order me. Nayi entry `x = c[i]` dekho:

- Agar `w < 2`, to kul 2 se kam entries rakhi hain, to `x` ki 2 se kam rakhi copies hain: rakho.
- Agar `c[w - 2] != x`: rakhi list sorted hai aur `x` ki zyada se zyada 1 copy par khatam hoti hai (agar `c[w - 2]` aur `c[w - 1]` dono `x` hote, to pehla test barabar hota). Rakho.
- Agar `c[w - 2] == x`: tab `c[w - 1]` sorted order me `c[w - 2]` aur `x` ke beech hai, to wo bhi `x` hai. 2 copies pehle se rakhi hain: `x` kaato.

Har case me step ke baad invariant bana rehta hai.

**Usi array me likhna surakshit kyun hai?** Hamesha `w ≤ i`, kyunki jab `i` 1 badhta hai to `w` zyada se zyada 1 badhta hai. To `c[w] = c[i]` aise cell me likhta hai jo pehle hi padha ja chuka (ya khud `c[i]` me). Jo abhi padhna hai uska kuch nahi mitta. Aur comparison `c[w - 2]` use karta hai, **rakhe** hisse ka ek cell, jisme theek wahi hai jisse hume compare karna hai.

**2 ungliyon wali tasveer.** Daayin ungli us entry par rakho jo padh rahe ho aur baayin pehli khaali line par. Dono upar se shuru hoti hain. Daayin ungli har step 1 line neeche jaati hai, hamesha. Baayin ungli sirf tab chalti hai jab koi entry rakhi jaaye, aur tab daayin ungli ke neeche ki entry baayin ungli ke neeche ki line par copy hoti hai. To ungliyon ke beech ka faasla theek ab tak kati entries ki ginti hai. Pehli kataai se pehle 2 ungliyan ek hi line par hain aur har entry khud par copy hoti hai, jo kuch nahi badalta; uske baad har rakhi entry apne upar ki kataaiyon jitni upar khisakti hai.

Chalo Example 1 chalaate hain, 0-based:

| i | c[i] | w before | c[w - 2] | action | w after |
|---|---|---|---|---|---|
| 0 | 2041 | 0 | - | keep (w < 2) | 1 |
| 1 | 2041 | 1 | - | keep (w < 2) | 2 |
| 2 | 2041 | 2 | 2041 | strike off | 2 |
| 3 | 2055 | 2 | 2041 | keep, c[2] = 2055 | 3 |
| 4 | 2055 | 3 | 2041 | keep, c[3] = 2055 | 4 |
| 5 | 2063 | 4 | 2055 | keep, c[4] = 2063 | 5 |
| 6 | 2063 | 5 | 2055 | keep, c[5] = 2063 | 6 |
| 7 | 2063 | 6 | 2063 | strike off | 6 |
| 8 | 2063 | 6 | 2063 | strike off | 6 |

`k = 6`, aur `c[0..5] = 2041 2041 2055 2055 2063 2063`. Step 3 par 2055 teesre 2041 ke upar likha jaata hai, jo theek wahi cell hai jo kata tha.

Ab Example 4, `1 1 1 2 2 3`, sahi niyam ke saath:

- `i = 0, 1`: rakho, `w = 2`, rakhi `1 1`.
- `i = 2`: `c[w - 2] = c[0] = 1` 1 ke barabar: kaato, `w` 2 par rehta hai.
- `i = 3`: `c[0] = 1`, 2 nahi: rakho, `c[2] = 2`, `w = 3`.
- `i = 4`: `c[w - 2] = c[1] = 1`, 2 nahi: rakho, `c[3] = 2`, `w = 4`.
- `i = 5`: `c[2] = 2`, 3 nahi: rakho, `c[4] = 3`, `w = 5`.

Jawab `5` aur `1 1 2 2 3` hai. `i = 4` par niyam ne `c[1]` dekha, ek rakha hua 1, aur sahi samjha ki card 2 ki ab tak sirf 1 copy rakhi hai.

Aur Example 3, `7 7 7 7 7`: pehli 2 muft me rehti hain (`w < 2`), aur `i = 2, 3, 4` ke liye test `c[0] = 7` har baar 7 ke barabar hai, to teeno 3 kat jaati hain aur `w` 2 par rehta hai. Niyam ko farak nahi padta ki block kitna lamba hai; 2 copies likhne ke baad block ka baaki hissa har ek 1 comparison me chhoot jaata hai.

**Pehle ek galat raasta.** Brute force `c[i - 2]` se compare karta tha, to wahi test rakhkar sirf write pointer jodna swabhaavik hai: `c[i]` rakho agar `i < 2` ya `c[i] != c[i - 2]`, phir `c[w] = c[i]`. Chalo ise Example 4, `1 1 1 2 2 3`, par chalaate hain:

- `i = 0, 1`: rakho, `w = 2`.
- `i = 2`: `c[2] = 1`, `c[0] = 1`: kaato.
- `i = 3`: `c[3] = 2`, `c[1] = 1`: rakho, **`c[2] = 2`**, `w = 3`.
- `i = 4`: `c[4] = 2`, aur `c[2]`... ab 2 hai, asli 1 nahi. Barabar: kaato.
- `i = 5`: `c[5] = 3`, `c[3] = 2`: rakho, `c[3] = 3`, `w = 4`.

Ye `4` aur `1 1 2 3` print karta hai. **Lekin ye galat jawab hai!** Jawab `5` aur `1 1 2 2 3` hai. Doosra 2 kat gaya, kyunki ek pal pehle `c[2]` pehle 2 se overwrite ho chuka tha. Erase version me `c[i - 2]` surakshit tha, kyunki erase ne kabhi `i` se pehle ka hissa nahi chhua; 2-pointer version me `i` se pehle ka hissa theek wahi hai jahan hum likhte hain. **Seekh: jab ek hi array padhte aur likhte ho, tay karo ki har index kis hisse ko darshaata hai. Likhe hue hisse (`c[w - 2]`) se compare karo, kabhi us input cell se nahi jo shayad overwrite ho chuka ho.**

**Ek doosra galat raasta.** Pichhle stages ka saada "remove duplicates" aakhri rakhi entry, `c[w - 1]`, se compare karta hai. Use yahan lagaane se har card ek baar rehta hai: Example 1 par ye `3` aur `2041 2055 2063` print karta hai. **Lekin ye galat jawab hai!** Aur `c[w - 3]` se compare karna 3 copies tak rakhta hai: Example 1 par ye 2041 ki 3 aur 2063 ki 3 rakhta hai. **Seekh: peeche ki doori theek utni hai jitni copies allowed hain. "Zyada se zyada `m` copies" ke liye `c[w - m]` se compare karo, aur pehli `m` entries muft rakho (`w < m`).**

**Complexity ke dabbe.** Brute force `O(n^2)` moves hai. Kya sorting madad karegi? List pehle se sorted hai. Kya hash map madad karega? Card se count tak ka map `O(n)` me chalta hai, par use `O(n)` extra memory chahiye aur wo sorted order ko andekha karta hai. Kya 1 pass me `O(1)` memory ke saath kar sakte hain? Haan: wahi 2-pointer loop hai, har entry ek baar padhi aur zyada se zyada ek baar likhi.

**Seedhe doosra array kyun nahi?** Rakhi entries ko nayi list me copy karna bhi utna hi sahi hai, aur Python ya JavaScript me log aksar pehle yahi likhte hain. Iska kharcha `O(n)` extra memory hai, jo is problem ki limits ke liye theek hai. In-place version tab maayne rakhta hai jab data bahut bada ho, jab interviewer `O(1)` extra memory maange, ya jab array kisi caller ka ho jo use badla hua chahta hai. Achhi baat ye hai ki 2 versions ek hi loop hain: doosre array `out` ke saath test hai `len(out) < 2 or c[i] != out[-2]`, aur `out` `c[0..w-1]` ka kaam karta hai. Agar madad mile to pehle wo version likho, phir dekho ki `out` `c` ke andar reh sakta hai.

> **Note:** Slow/fast pointer pattern hamesha same hai: `i` har element padhta hai, `w` agli khaali jagah par hai, aur ek condition tay karti hai ki `c[i]` `c[w]` par copy ho ya nahi. Sirf condition badalti hai: zeros khiskaane ke liye "zero nahi", duplicates hataane ke liye "`c[w - 1]` ke barabar nahi", yahan "`c[w - 2]` ke barabar nahi".

## Code likho

Pehle sanity checks:

- Kya `w` 0 se shuru hota hai, aur `i` har entry par chalta hai?
- Kya test `w < 2 || c[i] != c[w - 2]` hai, `w < 2` pehle, taaki `c[w - 2]` kabhi negative index par na padha jaaye?
- Kya comparison `c[w - 2]` (likha hissa) se hai, `c[i - 2]` (input) se nahi?
- Kya `c[w] = c[i]` `w` badhne se pehle hota hai?
- Kya `k = w` print hota hai, uske baad theek `c[0..w-1]`?
- Kya output 1 string me banta hai? Ye 10 digits ke 7 · 10^4 numbers ho sakte hain, lagbhag 770 KB.

**C++.**

```cpp
int w = 0;
for (int i = 0; i < n; i++) {
    if (w < 2 || c[i] != c[w - 2]) {
        c[w] = c[i];
        w++;
    }
}
string out = to_string(w) + "\n";
for (int i = 0; i < w; i++) {
    if (i) out += ' ';
    out += to_string(c[i]);
}
out += '\n';
cout << out;
```

`||` `w < 2` sach hone par wahin ruk jaata hai, to `w = 0` ya `1` par `c[w - 2]` kabhi evaluate nahi hota. Agar tum 2 tests ki jagah badlo, to C++ me `c[-2]` undefined behaviour hai: crash ho sakta hai, ya chupchaap kachre se compare kar sakta hai.

**Java.**

```java
int w = 0;
for (int i = 0; i < n; i++) {
    if (w < 2 || c[i] != c[w - 2]) {
        c[w] = c[i];
        w++;
    }
}
StringBuilder out = new StringBuilder();
out.append(w).append('\n');
for (int i = 0; i < w; i++) {
    if (i > 0) out.append(' ');
    out.append(c[i]);
}
out.append('\n');
System.out.print(out);
```

Java me tests ki jagah badalne par kachra padhne ki jagah `c[-2]` par `ArrayIndexOutOfBoundsException` aayega. `c` ek `long[]` hai, to `!=` values compare karta hai. Saavdhaan agar kabhi `Long[]` ya `List<Long>` use karo: boxed `Long` objects par `!=` references compare karta hai aur 127 se badi values ke liye galat hai.

**Input aur output ke size ke baare me.** Sabse bade tests me 4 · 10^5 entries hain, lagbhag 800 KB input. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java `In` class, aur dono output 1 string me banate hain, kyunki `System.out.print` se 7 · 10^4 numbers ek-ek karke print karna dheema hai.

**Ise brute force se jaancho.** Ek stress script jo sirf 3 ya 4 alag card numbers se 10 tak entries ki sorted lists banata hai, taaki lambe blocks aam hon, aur ek simple counting hal se compare karta hai, `c[i - 2]` bug lagbhag turant pakad leta hai: use bas 3 ya zyada ka block chahiye jiske baad theek 2 ka block ho. Isiliye hidden tests me aise kai patterns jaan-boojhkar hain.

**Python par ek baat.** Python reference bhi list `c` par usi jagah kaam karta hai aur `c[:w]` print karta hai. Slicing copy banata hai, par sirf ek baar, ant me. `" ".join(map(str, ...))` aur 1 `sys.stdout.write` se output banana loop me `print` bulaane se kaafi tez hai.

[[code-tabs]]

Saare 5 programs wahi loop chalaate hain. C version output ko `sprintf` se 1 buffer me banata hai aur `fwrite` se likhta hai. JavaScript version numbers ke array par usi jagah kaam karta hai aur `c.slice(0, w).join(" ")` print karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum tez pointer `i` ko har entry padhte aur dheeme pointer `w` ko rakhi entries upar se likhte dekhte hain.

[[visual:at-most-twice-dry-run]]

6 baar rakha aur 3 baar kaata; `w` 6 par rukta hai aur pehle 6 cells dobara likha register hain.

**Time complexity:** har entry ek baar padhi aur zyada se zyada ek baar likhi jaati hai, to `O(n)`. `n = 4 · 10^5` ke liye ye 10^6 se kam simple steps hain, erase loop ke lagbhag `8 · 10^10` moves ke saamne.

**Space complexity:** `O(1)` extra: 2 indexes. List khud `O(n)` hai aur jawab ke liye dobara use hoti hai.

Dilchasp observations:

- **In-place compaction ek read pointer aur ek write pointer hai.** Write pointer kabhi read pointer se aage nahi jaata, to bina padha kuch overwrite nahi hota.
- **Sorted order "ab tak kitni copies?" ko "2 peeche dekho" me badal deta hai.** Unsorted list par tumhe counts ka map chahiye hota.
- **Copies ki ginti hi peeche dekhne ki doori hai.** Zyada se zyada 1: `c[w - 1]`. Zyada se zyada 2: `c[w - 2]`. Zyada se zyada `m`: `c[w - m]`.
- **Loop me erase karna quadratic hai.** Har erase poonchh khiskaata hai; jawab seedhe banana un saare moves se bachata hai.
- **Pehli `m` entries hamesha surakshit hain.** Kisi card ki `m` rakhi copies tab tak nahi ho saktin jab tak kul `m` entries na rakhi jaayen, isiliye test `w < m` se shuru hota hai.
- **Kate hue cells dobara kaam aate hain.** Agli rakhi entry pehle khaali hue cell me aati hai, to rakha hua hissa jude rehta hai.

Humne ise kaise jaancha:

- Ek counting brute force ne har chhota test jaancha.
- 3 ya zyada ke blocks jinke baad theek 2 ke blocks hon, input `c[i - 2]` se compare karne ko pakadte hain.
- 2 ke blocks wale samples aur random tests sirf 1 copy rakhne ko pakadte hain; 3 aur 4 ke blocks 3 rakhne ko.
- Wo lists jahan kuch nahi katta (sab alag, har card theek do baar) jaanchti hain ki achhi list ko chheda na jaaye, aur sabse bada output deti hain.
- 1 card ki 4 · 10^5 entries erase loop ko pakadti hain.
- 10^9 tak ke card numbers range jaanchte hain.

Aam galtiyan:

- Array ka aage ka hissa overwrite hone ke baad `c[i - 2]` se compare karna.
- `c[w - 1]` (1 rakhta hai) ya `c[w - 3]` (3 rakhta hai) se compare karna.
- `w < 2` se pehle `c[i] != c[w - 2]` test karna.
- Pehle `w` cells ki jagah poora array print karna.
- Loop me vector ya list se erase karna.
- Ye bhoolna ki `k` `n` ho sakta hai: output buffer me poori list ki jagah honi chahiye.

Is chapter ke related problems: `remove-repeat-tokens` (wahi pattern zyada se zyada 1 copy ke saath), `move-zeros-keep-order` (wahi read aur write pointers condition "zero nahi" ke saath) aur `pair-difference-count` (sorted list me barabar values ke runs ka ek aur use).

Interview follow-ups:

- **Agar har card zyada se zyada `m` baar aa sake?** `c[i]` rakho agar `w < m` ya `c[i] != c[w - m]`. Proof wahi hai: agar `m` jagah peeche ki rakhi entry `x` hai, to uske baad ki saari `m` bhi.
- **Agar list sorted na ho, aur order wahi rehna chahiye?** "Peeche dekho" trick fail hoti hai, kyunki copies saath nahi. Counts ka hash map use karo: `c[i]` tab tak rakho jab tak uska count 2 se kam hai. `O(n)` time, `O(n)` memory.
- **Agar ye bhi batana ho ki kaunsi entries kati?** Chhodte waqt unhe doosri list me likho, ya har baar `else` branch chalne par `i` note karo.
- **Agar list linked list ho?** Wahi niyam "aakhri rakhi" pointer ke saath chalta hai: aakhri 2 rakhi nodes ke 2 references rakho, aur node ko tab unlink karo jab purana wala uske barabar ho.
- **Agar entries stream me aayen aur tum unhe store na kar sako?** Har rakhi entry turant print karo aur sirf aakhri 2 printed values yaad rakho. Test wahi hai, `printed < 2 or x != secondLast`, aur memory `O(1)` hai.
- **Agar niyam card ke hisaab se badle, jaise bade parivaaron ke liye 3 collections?** Tab peeche dekhne ki doori card par tiki hai; uski jagah run counter use karo: current run ki lambai gino aur tab tak rakho jab tak wo us card ki limit se kam hai.

**Revision card:** tez `i` padhta hai, dheema `w` likhta hai; `c[i]` rakho agar `w < 2` ya `c[i] != c[w - 2]`; `c[w++] = c[i]`; `k = w`; `O(n)` time, `O(1)` extra; likhe hue hisse se compare karo, kabhi input `c[i - 2]` se nahi.

**Jab ek hi array padhte aur likhte ho, us se compare karo jo tumne likha hai, us se nahi jo pehle wahan tha.**
