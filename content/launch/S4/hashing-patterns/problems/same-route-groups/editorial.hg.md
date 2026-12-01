## Samasya

**`n` musafiron me se har ek un bus stops ki list deta hai jo wo use karta hai, kisi bhi order me aur shaayad repeats ke saath. Jo musafir bilkul same set of stops use karte hain, wo 1 group banate hain. Groups ki ginti aur sabse bade group ka size print karo.**

```
Input:
5
3 4 2 7
2 7 4
5 4 2 4 7 2
1 9
3 7 2 4

Output:
3 3
```

5 forms ye sets batate hain: `{2, 4, 7}`, `{4, 7}`, `{2, 4, 7}`, `{9}` aur `{2, 4, 7}`. Ye 3 alag sets hain, to 3 groups. Set `{2, 4, 7}` 3 musafiron ka hai, sabse zyada, isliye hum `3 3` print karte hain.

## Samasya samjho

Turant code par mat koodo. Poori problem 1 shabd me chhupi hai: **set**. Chalo iske baare me bilkul saaf ho jaate hain.

Form ek line hai jaise `4 2 4 7 2`. List ki tarah isme 5 numbers hain, ek tay order me. Set ki tarah isme sirf 3 members hain: 2, 4 aur 7. Bus pass office ko set se matlab hai:

- **Order se fark nahi padta.** `4 2 7` aur `7 4 2` ek hi musafir route hain.
- **Repeats se fark nahi padta.** `4 2 4 7 2` ab bhi stops 2, 4 aur 7 hai. Ek stop do baar likhne se route lamba nahi hota.
- **Har member se fark padta hai.** `4 7` aur `2 4 7` same nahi hain. Jo route "lagbhag same" hai, wo alag route hai.

Ye raha Sample 1 dono tarah likha hua:

| musafir | form jaisa likha | set |
|---|---|---|
| 1 | `4 2 7` | `{2, 4, 7}` |
| 2 | `7 4` | `{4, 7}` |
| 3 | `4 2 4 7 2` | `{2, 4, 7}` |
| 4 | `9` | `{9}` |
| 5 | `7 2 4` | `{2, 4, 7}` |

To asli kaam ye hai: **2 musafir 1 group me tabhi hain jab unke sets barabar hain.** Alag sets gino, aur wo set dhoondho jo sabse zyada musafiron ka hai.

> **Note:** "Same set" ek equivalence hai: har musafir apne set ke group me hai, aur jo 2 musafir ek teesre ke saath 1 group me hain, wo aapas me bhi 1 group me hain. Isiliye "groups" saaf taur par tay hote hain. Jab bhi koi problem kahe "ye cheezein same maani jaayengi", khud se poochho ki in sabko 1 standard form me kaise badla ja sakta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n forms -> turn each form into 1 standard key -> count the keys in a map -> print (number of keys, largest count)
```

### Input ke sawaal

- Kitne musafir? **1 se 10^5 tak.**
- Form kitna lamba? **Kam se kam 1 stop.** Saare forms milakar zyada se zyada 10^5 stop codes rakhte hain, to ek form bahut lamba ho sakta hai jab baaki chhote hon.
- Stop code kitna bada? **1 se 10^6 tak.** Codes me alag-alag digits hote hain: 7, 23 aur 123 sab aa sakte hain.
- Kya form me stop repeat ho sakta hai? **Haan,** kitni bhi baar.
- Kya 2 musafir bilkul same line likh sakte hain? **Haan.** Wo 1 group ke 2 musafir hain.

### Output ke sawaal

- Kitne numbers? **2, 1 line par:** groups ki ginti, phir sabse bade group ka size.
- Kya 0 groups ho sakte hain? **Nahi.** Kam se kam 1 musafir hai, aur har musafir kisi group me hai.
- Agar 2 groups sabse bade size par barabar hon? **Hum sirf size print karte hain,** to tie se kuch nahi badalta.
- Numbers kitne bade ho sakte hain? **Zyada se zyada 10^5.** Yahan `int` theek hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se karte hain.

**Example 1:** upar wala Sample 1 → `3 3`.

**Kyun ye example?** Isme chhoti si jagah me har tarah ka fark hai: ek badla hua order (musafir 5), repeats wala form (musafir 3), doosre set ka subset (musafir 2) aur ek form jo kisi se nahi milta (musafir 4).

**Example 2:** forms `10 20`, `20 10`, `20 10 20` → `1 3`.

**Kyun ye example?** Text ki tarah saare 3 forms alag dikhte hain, aur saare 3 same set hain. Jo solution lines ko waise hi milata hai jaise likhi gayin, wo yahan 3 groups paata hai.

**Example 3:** forms `1 23`, `12 3`, `123`, `3 12` → `3 2`.

**Kyun ye example?** Digits 1, 2 aur 3 har form me aate hain. Sets `{1, 23}`, `{3, 12}` aur `{123}` sab alag hain, par agar inke members bina space ke saath-saath likho, to `{1, 23}` aur `{123}` dono `123` jaise dikhte hain. Ye example key par nishaana hai, grouping par nahi.

**Example 4:** forms `5 5 5`, `5`, `5 5` → `1 3`.

**Kyun ye example?** Sirf repeats. Lists ki lambai 3, 1 aur 2 hai, phir bhi saare 3 set `{5}` hain.

Chalo musafir 1 se shuru karke Example 1 ko haath se group karte hain. Har form ka set likhte hain, phir dekhte hain ki kaunse groups pehle se hain:

- Musafir 1, `4 2 7`: set `{2, 4, 7}`. Abhi koi group nahi, to ye group A shuru karta hai. Sizes: A = 1.
- Musafir 2, `7 4`: set `{4, 7}`. Ye A ke barabar nahi, kyunki 2 gayab hai. Ye group B shuru karta hai. A = 1, B = 1.
- Musafir 3, `4 2 4 7 2`: set `{2, 4, 7}`. A ke barabar. A = 2.
- Musafir 4, `9`: set `{9}`. Naya group C. C = 1.
- Musafir 5, `7 2 4`: set `{2, 4, 7}`. A ke barabar. A = 3.

3 groups, sabse bade me 3 musafir: `3 3`.

Observations:

- **Haath se sets milaate waqt humne bina dhyaan diye unhe sort kar diya.** Humne har baar `{2, 4, 7}` badhte order me likha, to "A ke barabar" ek nazar ka kaam tha. Yahi trick hai: **har set ko 1 tay order me likho, aur barabar sets barabar lists ban jaate hain.**
- **Sirf sort kaafi nahi, repeats bhi hatane honge.** `4 2 4 7 2` sort hokar `2 2 4 4 7` banta hai, jo list `2 4 7` nahi hai.
- **Jab har form ki standard key ho, grouping bas ginti hai.** Groups ki ginti alag keys ki ginti hai. Group ka size ye hai ki uski key kitni baar aayi.
- **Barabar keys ginna frequency map hai,** bilkul lesson ki tarah: 1 pass, `count[key] += 1`.

**Pehle ek galat mod.** Ye kehna aasaan lagta hai: "har form sort karo, aur sorted lists milao". Example 4 par ye `5 5 5`, `5` aur `5 5` deta hai, 3 alag lists, to 3 groups. **Par ye galat jawab deta hai!** Jawab 1 group hai. Sort order theek karta hai par repeats rakh leta hai, aur repeats set ka hissa nahi hain. **Seekh: key banane se pehle wo saare tareeke list karo jinse 2 "barabar" cheezein alag dikh sakti hain (yahan: order aur repeats), aur pakka karo ki key un sabko hata de.**

**Doosra galat mod.** Ab key hai "sorted, repeats hataaye hue", aur use map me daalne ke liye koi numbers ko ek ke baad ek likh kar string bana deta hai: `{2, 4, 7}` banta hai `"247"`. Example 3 par `{1, 23}` banta hai `"123"` aur `{123}` bhi banta hai `"123"`. **Par ye galat jawab deta hai!** 2 alag sets ko 1 key mil gayi, to program 3 ki jagah 2 groups paata hai. **Seekh: key alag cheezon ke liye alag honi chahiye, sirf barabar cheezon ke liye barabar nahi. Hisson ke beech separator lagao: `"1 23 "` aur `"123 "` kabhi confuse nahi ho sakte.**

### Brute force

Sabse seedha idea haath wale run ko follow karta hai: groups ki list rakho, aur har naye musafir ko pehle rakhe gaye musafiron se milao.

```
for each commuter t:
    S = the set of t's stops
    for each earlier commuter u:
        if set(u) == S: put t in u's group, stop
    if no match: t starts a new group
count the groups and their sizes
```

Ye sahi hai: 2 sets ko sets ki tarah milaaya jaata hai, to order aur repeats ise kabhi dhokha nahi de sakte. Par `n = 10^5` musafiron ke saath jinke sab sets alag hain, musafir `t` saare `t - 1` pichhlon se milaaya jaata hai: lagbhag `n² / 2 = 5 · 10^9` set comparisons. 1 nanosecond har ek par bhi ye 5 seconds hain; asli set comparisons kahin dheeme hain. Ye chhote tests ke liye achha checker hai, isse zyada kuch nahi.

Barbaadi kahan hai? Har comparison baar-baar poochhta hai "kya ye set us set ke barabar hai?". Agar har set ka ek standard naam hota, to hum sabse milaane ki jagah hash map se O(1) me pooch sakte the "kya ye naam dekha hai?".

### Optimal

Har set ko 1 standard naam do, uska **signature**, aur signatures gino.

**Step 1: form ka signature.** Stops sort karo, repeats hatao, aur unhe ek string me jodo, har stop ke baad ek space. `4 2 4 7 2` → sorted `2 2 4 4 7` → repeats ke bina `2 4 7` → string `"2 4 7 "`.

**Step 2: gino.** Ek hash map rakho jo signature se us signature wale musafiron ki ginti tak jaata hai. Har musafir ke liye uske signature ki count me 1 jodo, aur ab tak ki sabse badi count yaad rakho.

**Step 3: jawab.** Groups ki ginti map me keys ki ginti hai. Sabse bada group sabse badi count hai.

Chalo Sample 1 ko map ke saath chalaate hain:

| musafir | form | signature | baad me map | sabse bada |
|---|---|---|---|---|
| 1 | `4 2 7` | `"2 4 7 "` | `{"2 4 7 ": 1}` | 1 |
| 2 | `7 4` | `"4 7 "` | `{"2 4 7 ": 1, "4 7 ": 1}` | 1 |
| 3 | `4 2 4 7 2` | `"2 4 7 "` | `{"2 4 7 ": 2, "4 7 ": 1}` | 2 |
| 4 | `9` | `"9 "` | 3 keys, `"9 "` ki 1 | 2 |
| 5 | `7 2 4` | `"2 4 7 "` | `"2 4 7 "` ki 3 | 3 |

3 keys aur sabse badi count 3: `3 3`, haath wale run jaisa hi.

**Ye sahi kyun hai?** Hume 2 baatein chahiye. Pehli, barabar sets barabar signatures dete hain: signature sirf is par nirbhar hai ki set me kaunse stops hain, kyunki sort order hata deta hai aur repeats hatana repeats hata deta hai. Doosri, alag sets alag signatures dete hain: string `"2 4 7 "` ko spaces par todkar hum set wapas padh sakte hain, to 2 alag sets kabhi same string nahi bana sakte. Dono milakar: 2 musafiron ka signature tabhi same hai jab unka set same hai. To map ki keys hi groups hain, aur counts group sizes.

**C++.**

```cpp
string signature(vector<int>& stops) {
    sort(stops.begin(), stops.end());
    stops.erase(unique(stops.begin(), stops.end()), stops.end());
    string key;
    for (int s : stops) {
        key += to_string(s);
        key += ' ';
    }
    return key;
}
// for each commuter:
string key = signature(stops);
int c = ++groups[key];
best = max(best, c);
```

`unique` ek **sorted** range ke repeats ko ant me khiska deta hai aur batata hai ki distinct hissa kahan khatam hota hai; phir `erase` poonch kaat deta hai. Ye sirf wahi repeats hataata hai jo ek-doosre ke bagal me hain, isiliye ise `sort` ke baad aana hi chahiye. `groups` ek `unordered_map<string, int>` hai, aur `++groups[key]` 1 step me key ko 0 ke saath banata hai aur 1 jodta hai.

**Java.**

```java
static String signature(int[] stops) {
    Arrays.sort(stops);
    StringBuilder key = new StringBuilder();
    for (int i = 0; i < stops.length; i++) {
        if (i > 0 && stops[i] == stops[i - 1]) continue;
        key.append(stops[i]).append(' ');
    }
    return key.toString();
}
// for each commuter:
String key = signature(stops);
int c = groups.merge(key, 1, Integer::sum);
best = Math.max(best, c);
```

`Arrays.sort` ke baad repeat hamesha apni pehli copy ke theek baad baithta hai, to "agar pichhle wale ke barabar hai to chhod do" saare repeats hata deta hai. `groups.merge(key, 1, Integer::sum)` nayi key ke liye 1 rakhta hai aur purani me 1 jodta hai, aur nayi count lautaata hai, jo theek wahi hai jise hum `best` se milaate hain.

**Aur keys jo kaam karti hain.** Python me tuple hashable hai, to `tuple(sorted(set(stops)))` ek badhiya key hai jisme separator ki problem hi nahi. C++ me `map<vector<int>, int>` bhi chalta hai, kyunki vectors element-dar-element compare hote hain; tree ke liye ek `log` factor lagta hai. Python me `frozenset` bhi chalta hai. Hamara reference saari 3 languages me strings use karta hai taaki code har jagah ek jaisa padhe.

**Count array kyun nahi?** Lesson kehta hai ki jab keys chhote numbers hon to plain array map ko hara deta hai. Yahan key stops ka poora set hai, aur possible sets itne zyada hain ki har ek ko slot dena mumkin nahi. To hash map hi sahi tool hai.

## Code likho

Code se pehle sanity checks:

- Kya signature stops ko **numbers ki tarah** sort karta hai? `"10"` aur `"2"` ko text ki tarah sort karne se `10` pehle aata hai. Ye phir bhi consistent hai, to grouping nahi tootegi, par numeric sorting saaf choice hai.
- Kya repeats sort ke **baad** hataaye jaate hain?
- Kya har stop ke baad separator hai, taaki `{1, 23}` aur `{123}` alag rahein?
- Kya `best` ko 1 jodne ke **baad** wali count se update kiya jaata hai?
- Kya groups ki ginti map ke size se li jaati hai, haath se nahi gini jaati?
- Kya hum `k` padhte hain aur phir theek `k` codes, taaki agla musafir sahi jagah se shuru ho?

**Input size ke baare me.** Saare forms milakar zyada se zyada 10^5 codes rakhte hain, to input 1 MB se kam hai. Phir bhi C++ me `ios::sync_with_stdio(false)` aur Java me chhota `In` reader use karo; `Scanner` se 10^5 numbers padhna bekaar me dheema hai. C++ me `groups.reserve(2 * n)` map me ek baar jagah bana deta hai, taaki badhte waqt wo khud ko dobara na banaye.

[[code-tabs]]

C++ aur Java code line-dar-line milte hain: `n` padho, phir har musafir ke liye `k` aur codes padho, signature banao, aur use gino. Python version `sorted(set(stops))` use karta hai, jo pehle repeats hataata hai aur phir sort karta hai; set ke liye in 2 steps ka order maayne nahi rakhta. JavaScript `Set` use karta hai aur `(a, b) => a - b` se sort karta hai, kyunki uska default `sort` text ki tarah compare karta hai. C me hash map nahi hai, to C version sort karke group karta hai: wo har musafir ke stops sort karta hai, phir musafiron ko unki stop lists se sort karta hai, aur barabar sets bagal-bagal aa jaate hain, jahan 1 pass unhe gin leta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain ki har form apni key me kaise badalta hai, aur map kaise badhta hai.

[[visual:route-groups-dry-run]]

Keys hain `2 4 7`, `4 7`, `2 4 7`, `9`, `2 4 7`. Map ant me 3 keys rakhta hai, aur key `2 4 7` ki count sabse badi hai, 3.

**Time complexity:** maan lo `K` input me codes ki kul ginti hai. Lambai `k` ka form sort karne me `O(k log k)` lagta hai, to saare forms zyada se zyada `O(K log K)` lete hain. Strings banana aur unhe hash karna kul `O(K)` characters ka kaam hai. Har map step average me O(1) hai. Kul: `O(K log K)`, limits par lagbhag `10^5 · 17` steps, jabki brute force me lagbhag `5 · 10^9` set comparisons.

**Space complexity:** map me rakhi keys ke liye `O(K)`.

Dilchasp observations:

- **Achhi key ke saath grouping bas ginti hai.** Jab barabar cheezein ek key share karti hain, groups ki ginti map ka size hai.
- **Key ke 2 kaam hain.** Barabar cheezon ko barabar keys milni chahiye (sort, repeats hatao) aur alag cheezon ko alag keys (separator). Zyaadatar bugs in 2 me se 1 ko todte hain.
- **Chhota signature sort karna sasta hai.** Har form par hum `O(k log k)` dete hain, aur total lagbhag linear rehta hai.
- **Musafiron ka order maayne nahi rakhta.** Forms ko shuffle karo aur jawab wahi rehta hai, jo ek achha jaldi wala test hai.

Humne ise kaise test kiya:

- Brute force ne, asli sets ko jodi-jodi milaakar, har chhota test check kiya.
- Sirf order me alag forms us key ko pakadte hain jo likha hua order rakhti hai.
- Sirf repeats me alag forms (`5 5 5`, `5`, `5 5`) us key ko pakadte hain jo repeats rakhti hai.
- `{1, 23}`, `{12, 3}` aur `{123}` jaise sets, aur `{4, 56}`, `{45, 6}` aur `{456}`, bina separator wali key ko pakadte hain.
- Ek set ke subsets check karte hain ki "lagbhag barabar" alag rahe.
- 10^5 musafir jinka har ek ka 1 stop hai, aur 1 musafir jiske 10^5 stops hain, size limits ke dono siron ko check karte hain.

Aam galtiyan:

- Stops sort karna par repeats rakhna.
- Repeats hatana par sort na karna, to likha hua order key me aa jaata hai.
- Numbers ko bina separator jodna.
- C++ me pehle sort kiye bina `unique` use karna, jo wo repeats chhod deta hai jo bagal me nahi hain.
- Groups ki ginti ki jagah musafiron ki ginti, ya alag stops ki ginti print karna.

Is chapter ki related problems: `cipher-shift-families` (letter differences se bana signature), `matching-domino-pairs` (2 numbers ka signature, chhota pehle) aur `equal-row-column-pairs` (rows ko keys banakar dhoondhna).

Interview follow-ups:

- **Agar repeats maayne rakhte, to `5 5 9` aur `5 9` alag hote?** Tab key repeats ke saath sorted list hai, ek multiset. Sirf "repeats hatao" wala step chala jaata hai.
- **Agar order bhi maayne rakhta?** Tab likha hua form hi key hai. Koi sorting nahi.
- **Agar stops 60 tak hote aur hum sorting nahi chahte?** 64-bit mask use karo: bit `s` on hai jab stop `s` set me hai. Barabar sets barabar numbers dete hain, aur mask ek sasti key hai.
- **Agar sets bahut bade hote aur hum lambi string keys se bachna chahte?** Har sorted set ko 64-bit number (ya 2 numbers) me hash karo, aur poore sets sirf tab milao jab hashes milein.
- **Agar sabse bade group ke musafir print karne hote?** Count ki jagah har key ke liye musafir numbers ki list rakho, Java me `computeIfAbsent(key, k -> new ArrayList<>())` ke saath.

**Revision card:** signature = separator ke saath sorted distinct stops; signatures ko hash map me gino; jawab = map size aur sabse badi count; `O(K log K)`; repeats kabhi mat rakho, likha hua order kabhi mat rakho, numbers kabhi chipkaao mat.

**Jab kisi rule ke hisaab se cheezein "same" maani jaati hain, har ek ko 1 standard key me badlo jo theek wahi rule hata de, aur grouping hash map ko karne do.**
