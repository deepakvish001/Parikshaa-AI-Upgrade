## Samasya

**`n` tag reads `a[1..n]` diye hain, har ek 1 se `10^18` tak ka number. Sabse zyada baar aane wala tag aur uska count print karo. Tie par sabse chhota tag print karo. Kuch hidden tests is tarah banaye gaye hain ki kamzor hash table dheema ho jaaye.**

```
Input:
5
40 7 40 1000000000000 7

Output:
7 2
```

Tag 40 2 baar padha gaya, tag 7 2 baar, aur bada tag ek baar. 40 aur 7 barabar hain, to chhota wala, 7, jeetta hai.

## Samasya samjho

Ginti ka idea naya nahi hai. Tum ise S3 `vote-tally-winner` (sabse zyada votes, tie ke niyam ke saath) aur S4 `least-frequent-badge` (sabse kam gate scans) me dekh chuke ho. **Naya hissa tests hain.** Ye problem hashing ke jaal wale chapter ka hai, aur iske hidden tests jaan-boojh kar C++ ke 1 bahut aam tukde ko dheema karne ke liye banaye gaye hain: plain `std::unordered_map<long long, int>`. To asli sawaal "kaise ginu?" nahi hai, balki "**ek test mere hash map ke saath kya kar sakta hai, aur main use kaise rokun?**"

Program ka dhaancha, details jaanne se pehle:

```
read n and the n tags -> count each tag -> keep the best (count, tag) -> print "tag count"
```

### Input ke sawaal

- Kitne reads? **1 se 2 · 10^5 tak.**
- Tag kitna bada? **1 se 10^18 tak.** Ye `2^31 - 1` se aage hai, to `int` ise nahi rakh sakta. Ye `2^53` se bhi aage hai, wo sabse bada poora number jo JavaScript `Number` theek-theek rakhta hai.
- Kya tag 0 ya negative ho sakta hai? **Nahi.** Har tag kam se kam 1 hai.
- Kya ek hi tag dobara aa sakta hai? **Haan,** yahi to poori baat hai. Aisa bhi ho sakta hai ki har tag alag ho.
- Kya input bada hai? **Lagbhag 900 KB tak.** 2 · 10^5 reads wale tests chhote tags use karte hain, aur 19-digit tags wale tests me reads kam hain.

### Output ke sawaal

- Kitne numbers? **2, 1 line me:** tag, phir uska count.
- Agar kai tags ka top count barabar ho? **Sabse chhota tag print karo,** wo nahi jo pehle padha gaya.
- Agar har tag alag ho? **Top count 1 hai,** har tag barabar hai, aur jawab sabse chhota tag hai.
- Kya reads ka order matter karta hai? **Sirf ties ke through,** aur tie ka niyam order ko ignore karta hai. To jawab sirf counts par tika hai.

> **Note:** "Tie par sabse chhota" aur "tie par pehle dekha gaya" alag niyam hain. Bahut sa code galti se doosra wala chun leta hai, kyunki kai library functions (Python ka `max`, loop me strict `>`) pehla jeetne wala rakhte hain jo unhe milta hai. Tie ka niyam do baar padho.

## Hal tak pahuncho

Chalo kuch logs haath se dekhte hain.

**Example 1:** `40 7 40 1000000000000 7` → `7 2`.

**Kyun ye example?** Ye ek tie hai jisme bada tag, 40, top count par pehle pahunchta hai. Jo code "top par pahunchne wala pehla tag" rakhta hai wo `40 2` print karta hai. Isme 13-digit ka tag bhi hai, jo `int` ko pehle hi tod deta hai.

**Example 2:** `999999999999999999 3 1000000000000000000 25` → `3 1`.

**Kyun ye example?** Har tag alag hai, to top count sirf 1 hai aur saare 4 tags barabar hain. Jawab sabse chhota tag, 3, hai, jo doosra padha gaya. Ye sabse bada allowed tag, `10^18`, bhi dikhata hai.

**Example 3:** `4294967297 1 4294967297 8 1 4294967297` → `4294967297 3`.

**Kyun ye example?** `4294967297` hai `2^32 + 1`. Agar program ise 32 bits me thoons de, to sirf neeche ke 32 bits bachte hain, aur wo `1` hain. Tab bade tag ke 3 reads aur tag 1 ke 2 reads mil kar "tag 1, 5 reads" ban jaate hain. 64-bit jawab bada tag hai 3 reads ke saath.

**Example 4:** `85229 170458 255687 85229 340916 426145 170458 85229` → `85229 3`.

**Kyun ye example?** Yahan har tag 85229 ka multiple hai. Jawab aasaan hai, par ye usi tarah ka log hai jo plain `unordered_map` ko chot pahunchata hai, jaisa hum dekhenge. 8 tags ke saath abhi kuch dheema nahi; das hazaaron ke saath hai.

Chalo Example 1 haath se karte hain, read dar read, counts ki ek notebook aur ek "ab tak ka best" ke saath:

- Read 1, tag 40: 40 ka count 1 hai. Ab tak ka best khaali hai, to best = (40, 1).
- Read 2, tag 7: 7 ka count 1 hai. Ye best count 1 ke barabar hai, aur 7 < 40, to best = (7, 1).
- Read 3, tag 40: 40 ka count 2 hai. 2 > 1, to best = (40, 2).
- Read 4, tag 1000000000000: count 1. 1 < 2, kuch nahi badalta.
- Read 5, tag 7: 7 ka count 2 hai. Ye 2 ke barabar hai, aur 7 < 40, to best = (7, 2).

Jawab `7 2` hai. Observations:

- **Best ko chalte-chalte rakha ja sakta hai.** Har read ke baad sirf abhi padhe gaye tag ka count naya hai, to sirf wahi tag aage aa sakta hai.
- **Update ka niyam hai "bada count, ya barabar count aur chhota tag".** Ye niyam ant me top count wale tags me sabse chhota deta hai, reads ka order kuch bhi ho. Kyun? Final jawab `t` lo jiska count `M` hai. Jab `t` `M` par pahuncha, uski tulna us waqt ke best se hui, jiska count zyada se zyada `M` tha, aur wo tulna jeet gaya, jab tak wahan pehle se barabar count wala chhota tag na ho, jo namumkin hai kyunki `t` count `M` wala sabse chhota hai. Uske baad koi tag `t` ko nahi hara sakta: koi `M` se upar nahi jaata, aur jo bhi tag `M` par pahunchta hai wo `t` se bada hai.
- **Ginti ke liye tag se count ka map chahiye.** Tags `10^18` tak jaate hain, to tag se index hone wala array sawaal se baahar hai.

**Pehle ek galat mod.** Jaldi wala Python hai `best = max(cnt, key=cnt.get)`. Example 1 par ye 40 lautata hai, kyunki `max` top value wali pehli key rakhta hai aur dict keys ko usi order me rakhta hai jisme wo pehli baar daali gayin. **Par ye galat jawab deta hai!** Niyam sabse chhota tag maangta hai, 7. **Seekh: library ka tie wala bartaav tumhare jawab ka hissa hai. Tie ka niyam khud likho.**

**Doosra galat mod, jis par ye chapter hai.** C++ me natural code ye hai:

```cpp
unordered_map<long long, int> cnt;
for (long long x : a) {
    int c = ++cnt[x];
    // update the best with c and x
}
```

Ye sahi hai. Ye har test par sahi jawab print karta hai. Kuch tests par ye 1 second ki limit ke saamne 15 seconds se zyada chalta hai. **Seekh: "hash map O(1) hai" un keys par ek average hai jo phail jaati hain. Jo tumhara hash function jaanta hai wo aisi keys chun sakta hai jo nahi phailtin.**

### Brute force

Bina kisi map ka seedha tareeka: (tag, count) pairs ki ek list rakho. Har read ke liye list ko shuru se chalo; agar tag wahan hai to uske count me 1 jodo, warna ant me (tag, 1) jodo. Phir list ko ek baar aur chalo aur best chuno.

Ye sahi hai, kyunki har pair apne tag ka sach count rakhta hai. Kitna dheema hai? `d` alag tags ke saath har read `d` pairs tak chalta hai. Jab har tag alag ho, to ye `1 + 2 + ... + n ≈ n^2 / 2` comparisons hain: `n = 2 · 10^5` ke liye lagbhag `2 · 10^10`. Bahut zyada dheema.

Ek cheez dekho: **hamle me fansa hash map theek yahi brute force ban jaata hai.** Jab saari keys 1 bucket me girti hain, to bucket ek linked list hai, aur har insert use chalta hai ye dekhne ke liye ki key pehle se hai ya nahi. To hamla map ko thoda dheema nahi karta; ye tumhare O(n) program ko waapas O(n^2) list bana deta hai.

### Optimal

Hume 2 cheezein chahiye: ek map jisme key ka bucket plan na kiya ja sake, aur upar wala update ka niyam. Fix se pehle chalo jaal ko saaf dekhte hain, hamari judge machine par naape gaye numbers ke saath.

**gcc ka `unordered_map` key ko bucket me kaise rakhta hai.** libstdc++ (wo C++ library jo gcc ke saath aati hai) me `std::hash<long long>` number ko hi lauta deta hai. Table me `B` buckets hain, aur `B` library ke andar ki ek fixed list ka prime hai. Key `x` bucket `x mod B` me jaati hai. Jab keys ki ginti `B` se aage jaati hai, table list ke agle prime tak badhti hai jo lagbhag kam se kam dugna ho, aur har key ko move karti hai.

Humne judge ke g++ (version 13.3, `-O2 -std=c++17`) par keys 1, 2, 3, ... daalte hue bucket count print kiya:

```
13, 29, 59, 127, 257, 541, 1109, 2357, 5087, 10273, 20753, 42043, 85229, 172933, 351061
```

To 42044 keys se 85229 keys tak table me theek **85229** buckets hain. Ab aise tags lo jo sab 85229 ke multiples hain: `85229, 170458, 255687, ...`. Inme se har ek `0 mod 85229` hai. Ye sab **bucket 0** me jaate hain, 1 linked list. Har naye tag ko poori list chalni padti hai ye pakka karne ke liye ki wo naya hai, aur chalte hue libstdc++ har node ke liye `key mod 85229` phir se nikaalta hai, ye dekhne ke liye ki bucket kahan khatam hota hai. Jab list me 42044 nodes ho jaate hain, har insert das hazaaron steps ka padta hai.

**Ye kitne steps hain?** anti-1 ke liye gino. Jab map 1 se 42043 keys tak badhta hai, buckets chhote primes hain aur 85229 ke multiples un par phail jaate hain, to wo hissa sasta hai. Phir table 85229 buckets par jaati hai aur ab tak ki saari 42044 keys bucket 0 me girti hain. Har baad wali nayi key chain chalti hai, jo shuru me 42044 lambi hai aur ant me 76000. Ye lagbhag `(76000^2 - 42044^2) / 2 ≈ 2.0 · 10^9` node visits hain, aur har visit ek 64-bit `mod` karta hai, jo darjanon cycles leta hai. Seconds, milliseconds nahi. Dohraaye gaye reads aur jodte hain: purana tag dhoondhna chain ko tab tak chalta hai jab tak wo mil na jaaye, average me aadhi chain.

Hamare tests par naapa gaya, jinme 85229 ke 10-digit multiples ke 60000 se 78000 reads hain:

| test | reads | alag tags | plain `unordered_map` | splitmix64 map |
|---|---|---|---|---|
| anti-1 | 78000 | 76000 | 17.0 s | 17 ms |
| anti-2 | 70000 | 70000 | 12.6 s | 20 ms |
| anti-3 | 78000 | 64000 | 9.8 s | 24 ms |
| anti-4 | 60000 | 55000 | 4.9 s | 14 ms |

Wahi keys 107897 ya 172933 ke multiples ke roop me plain map ke saath lagbhag 20 ms leti hain: 85230 se kam keys ke saath wo bucket counts kabhi aate hi nahi. **Chot pahunchane wala prime is par tika hai ki map kitni keys rakhega.** Isiliye yahan ke anti tests 85229 use karte hain, wo primes nahi jinke baare me tumne bade inputs ke liye padha hoga.

> **Note:** Ye numbers hamare judge par gcc ki libstdc++ ke baare me ek fact hain, har judge ka vaada nahi. Doosra compiler, library version ya input size doosre primes use kar sakta hai. Jo aadat tumhe bachati hai wo har jagah ek hi hai: kabhi kisi test ko apni keys ka bucket mat chunne do.

**Kya `reserve(n)` ise theek karta hai?** Nahi. `reserve(n)` bucket count ek baar set karta hai, list ke us pehle prime par jo `n` ya usse bada ho. Hamari machine par `reserve(78000)` 78779 buckets deta hai. Wo bhi ek jaana-maana prime hai, aur test `n` jaanta hai. Test anti-5 78779 ke 78000 multiples use karta hai: bina `reserve` wala plain map kabhi 78779 buckets tak nahi pahunchta aur 20 ms me chalta hai, par `reserve(n)` wala map har tag ko 1 bucket me daalta hai aur 11.1 s chalta hai. `reserve` speed ke liye achha hai, ye rehashing bachata hai, par ye bachaav nahi hai.

**Fix 1: aisa hash jise test plan na kar sake.** Har key ko bucket chunne se pehle ek mixing function se guzaaro, aur program shuru hote waqt clock se liya ek secret offset jodo. Aam pasand hai **splitmix64**: 2 multiply-aur-shift rounds jo har input bit ko saare 64 output bits par phaila dete hain. Mixing ke baad 85229 ke multiples me kuch common nahi bachta, aur kyunki offset har run par badalta hai, koi bhi pehle se kharab keys ka set nahi bana sakta.

```cpp
struct SplitMixHash {
    static unsigned long long mix(unsigned long long x) {
        x += 0x9e3779b97f4a7c15ULL;
        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
        x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
        return x ^ (x >> 31);
    }
    size_t operator()(unsigned long long x) const {
        static const unsigned long long OFFSET =
            chrono::steady_clock::now().time_since_epoch().count();
        return mix(x + OFFSET);
    }
};

unordered_map<long long, int, SplitMixHash> cnt;
cnt.reserve(n);
```

Teesra template argument map ko hamara hash use karne ko kehta hai. Ab `reserve(n)` rakhna theek hai: ye sirf rehashing bachata hai, kyunki ab key ka bucket pehle se nahi bataya ja sakta.

**Fix 2: koi hashing hi nahi.** Tags sort karo. Barabar tags padosi ban jaate hain, to sorted array par 1 walk har run ko gin leta hai. Runs tag ke badhte order me aati hain, to agar tum best ko sirf strictly bade count par badlo, to top count wali pehli run, sabse chhota tag, tiki rehti hai. Ye tags kuch bhi hon O(n log n) hai, aur input me kuch bhi ise dheema nahi kar sakta. Hamara C solution theek yahi karta hai, kyunki C me hash map nahi hai.

```cpp
sort(a.begin(), a.end());
long long best = 0;
int best_c = 0;
for (int i = 0; i < n;) {
    int j = i;
    while (j < n && a[j] == a[i]) j++;
    if (j - i > best_c) best_c = j - i, best = a[i];
    i = j;
}
```

`std::map<long long, int>` (ek balanced tree) teesra safe chunaav hai: har read par hamesha O(log n). Ye achhe hash map se ek constant se dheema hai, par iska koi worst case nahi jis par hamla ho.

**Java.** `HashMap<Long, Integer>` ko ye tests chot nahi pahunchate, 2 kaarnon se. Pehla, iski table ka size 2 ki power hai aur ye hash ko `h ^ (h >>> 16)` se milata hai, to odd prime ke multiples buckets par phail jaate hain. Doosra, Java 8 se, jo bucket 8 entries se aage badhta hai wo ek chhote red-black tree me badal jaata hai jab keys `Comparable` hon, to plan kiya gaya collision bhi har step par O(log n) ka padta hai, O(n) ka nahi. Hamare anti tests par Java 0.2 s se kam leta hai. Iski asli keemat **boxing** hai: har `long` key ek `Long` object banti hai aur har count ek `Integer`, jo C++ se dheema hai aur zyada memory leta hai, par ye ek constant factor hai, jaal nahi.

```java
HashMap<Long, Integer> cnt = new HashMap<>(2 * n);
long best = 0;
int bestC = 0;
for (int i = 0; i < n; i++) {
    long x = a[i];
    int c = cnt.merge(x, 1, Integer::sum);
    if (c > bestC || (c == bestC && x < best)) {
        best = x; bestC = c;
    }
}
```

`merge(x, 1, Integer::sum)` nayi key par 1 rakhta hai aur purani me 1 jodta hai, aur naya count lautata hai. Dhyan do `c` ek `int` hai, `Integer` nahi: hum numbers ko primitives par `>` aur `==` se compare karte hain, boxed objects par kabhi nahi.

**Python aur JavaScript.** Python `dict` integer `x` ko `x mod (2^61 - 1)` par hash karta hai aur 2 ki power wali table use karta hai jiska probe sequence upar ke bits bhi milata hai, to 85229 ke multiples achhe se phailte hain: hamare sabse bade tests par lagbhag 75 ms. JavaScript `Map` bhi safe hai. JavaScript me bada khatra value hai: `9007199254740993` jaisa tag `Number` me theek nahi rehta, isliye hamara JavaScript solution har tag ko uske string ke roop me rakhta hai. Barabar tags barabar strings hain, kyunki input me aage zero nahi hote, aur "chhota" matlab "chhota string, ya same length aur string ke roop me chhota".

**Complexity boxes.** List wala brute force O(n · d) hai. Sorting O(n log n) deti hai, balanced tree map O(n log d), aur achhe hash wala hash map expected O(n). Saare 3 safe raaste aaraam se fit hote hain: yahan `n log n` 4 · 10^6 steps se kam hai.

## Code likho

Code se pehle sanity checks:

- Kya tags 64-bit me padhe aur rakhe gaye (`long long`, `long`, JavaScript me string)?
- Kya C++ map custom hash use karta hai, ya koi hash hi nahi (sort, `std::map`)?
- Kya best `c > best_c` **ya** `c == best_c && x < best` par update hota hai?
- Kya Java me count primitive `int` ki tarah compare hota hai, boxed `Integer` ki tarah nahi?
- Kya best khaali shuru hota hai, `best_c = 0` ke saath, taaki pehla read hamesha aage aaye?
- Kya input tez padha jaata hai? 2 · 10^5 tak numbers aate hain.

**Apne map par bharosa karne se pehle use jaancho.** Upar ke numbers aankh band karke maanne ki zaroorat nahi. Ek chhota program likho jo keys `1, 2, 3, ...` daalta hai aur har badlaav par `bucket_count()` print karta hai: isse tumhare compiler ki prime list mil jaati hai. Phir ek generator likho jo tumhare input size ke prime ke multiples print kare, aur us par apna solution time karo. Agar ye seconds leta hai, to tumhara map hamle ke liye khula hai. Is problem ke anti tests theek aise hi bane: `gen.py` ke upar ka comment primes aur times likhta hai, judge ke apne flags ke saath naape hue.

**Switch se pehle ke reads plain map ko kyun nahi bachate.** Tum ummeed kar sakte ho ki sasta pehla hissa, jab map me 42043 buckets hain, baaki ki bharpaai kar dega. Nahi karta: keemat chain ki lambai me quadratic hai, aur chain switch ke baad hi banti hai. 42044 keys par hamla shuru karne ka matlab hai ki hamlawar ko ek billion steps ki keemat ke liye bas kuch hazaar aur keys chahiye. 2 · 10^5 chhote reads ke saath plain map tez hai, kyunki zyada se zyada 999 alag tags hain aur wo buckets par phail jaate hain; input ka size khatra nahi hai, keys ka chunaav hai.

C++ reference map ko `SplitMixHash` aur `reserve(n)` ke saath rakhta hai. `static const` offset ek hi baar nikalta hai, jab hash pehli baar call hota hai. Code me likha fixed offset bhi theek in tests ko rok deta, par tumhare published code ke khilaaf bana test use bhi nishaana bana sakta hai; clock har run ko alag banata hai.

Java me `new HashMap<>(2 * n)` table ko ek saath saari keys ki jagah deta hai, to ye kabhi resize nahi hoti; default load factor 0.75 ke saath `2 · n` ki capacity `n` keys rakhti hai. Ye sirf speed ki aadat hai, C++ me `reserve` jaisi: Java ki safety bit mixing aur tree buckets se aati hai, size se nahi.

[[code-tabs]]

5 references ek hi kaam apne-apne tareeke se karte hain. C++ splitmix64 map use karta hai, Java ek `HashMap<Long, Integer>`, Python ek `dict`, JavaScript tag string se keyed ek `Map`, aur C sort karke runs ginta hai. Sab har test par ek hi line print karte hain, aur sab anti tests 0.2 s se kaafi kam me khatam karte hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur counts aur badhat ko badalte dekhte hain.

[[visual:busiest-tag-dry-run]]

Tag 40 aage hai, 1 read par tie me 7 aage aata hai, 2 reads ke saath 40 phir aage hota hai, bada tag kuch nahi badalta, aur aakhri 7 2 par barabari karke chhota tag hone se jeetta hai.

**Time complexity:** splitmix64 map ke saath expected O(n), kyunki har read ek aise map me 1 lookup hai jiski keys barabar phailti hain. Sort wala version O(n log n) hai. Anti tests par plain `unordered_map` ke saath ye practice me O(n^2) hai, jo 5 se 17 seconds naapte hain.

**Space complexity:** map ke liye O(d), `d ≤ n` alag tags ke saath, aur input ke liye O(n).

Dilchasp observations:

- **Hash map ka O(1) random keys ka vaada hai.** Jab koi tumhare khilaaf tests likhta hai to wo random nahi hote.
- **libstdc++ ka bucket count ek jaana-maana prime hai.** Hamari machine par 42044 se 85229 keys ke liye ye 85229 hai; `reserve(n)` ke saath ye list ka pehla prime hai jo `n` ya usse bada ho. Jaana-maana matlab hamla mumkin.
- **Hamle me map brute force ban jaata hai.** 1 bucket, 1 linked list, n^2 / 2 steps.
- **Sorting par asar nahi hota.** Jab hash par bharosa na ho aur n log n kaafi tez ho, to sort karke gino.
- **Tie ka niyam alag bug hai.** Iska speed se koi lena-dena nahi, aur ye pehle hi sample par fail hota hai.

Humne kaise test kiya:

- Brute force (sort karke runs ginna) ne har chhota test jaancha.
- Jin ties me bada tag pehle aata hai (Sample 1, `5 5 5 3 3 3`, `2 1 2 1 2 1 3`) wo "pehle dekha gaya jeetta hai" pakadte hain.
- Lagbhag har test me `2^31 - 1` se aage ke tags `int` reads pakadte hain; 1 ke paas `2^32 + 1` 32-bit truncation pakadta hai.
- `2^53` aur `2^53 + 1` JavaScript `Number` pakadte hain.
- 85229 ke 60000 se 78000 multiples ke 4 tests plain `unordered_map` pakadte hain (1 s ke saamne 4.9 s se 17 s).
- 78779 ke 78000 multiples ka 1 test bina custom hash ke `reserve(n)` pakadta hai (11.1 s).
- Ek hi tag ke 2 · 10^5 reads sabse bada count dete hain.

Aam galtiyan:

- Jis problem ke tests dushman ho sakte hain us par plain `unordered_map<long long, int>` use karna.
- Ye maanna ki `reserve(n)` ya `max_load_factor` bachaav hai. Wo prime badalte hain, hash nahi.
- Sabse chhote ki jagah top count wala pehla tag chunna.
- Java me tags `nextInt()` se padhna ya C++ me `int` me rakhna.
- Tags ko JavaScript numbers ki tarah rakhna.

**Contest me ise aate hue kaise dekho.** 3 sawaal poochho. Kya key ek integer hai jise main default hash se hash karta hoon? Kya test mera bucket count jaan sakta hai (kya ye libstdc++ wala C++ hai)? Kya doosre log mera code padh kar uske khilaaf tests likh sakte hain, jaise hacking phase me? Agar jawab haan hain, to custom hash ya sort use karo. Fixed tests wale judge par khatra kam hai, par fix 10 lines ka hai, to ye rakhne laayak aadat hai.

Interview follow-ups:

- **Agar hash function public hai to random offset jodna kyun madad karta hai?** Hamlawar ko keys tumhara program chalne se pehle chunni padti hain; offset chalte waqt chuna jaata hai, to wo nahi jaan sakte ki kaunsi keys takraayengi.
- **Kya `std::map` dheema hai?** Haan, ek constant se: har lookup par lagbhag O(log n) pointer steps. Par iska koi bura case nahi, to jab time tight na ho to ye safe default hai.
- **String keys ka kya?** libstdc++ me `std::hash<string>` ek asli hash hai, us par hamla mushkil hai, par strings ko hash aur compare karne me time lagta hai. Java `String` keys apna hash cache karti hain; phir bhi lambe barabar-hash strings banaye ja sakte hain.
- **Kya counts khud jaal ho sakte hain?** Java me 2 `Integer` counts ko `==` se compare karna `Integer` cache ki wajah se sirf -128 se 127 tak kaam karta hai. Wo is chapter ke `same-count-registers` ka jaal hai.
- **Agar tags ek stream me aate aur memory tight hoti?** Tab exact jawab ke liye har alag tag ki memory chahiye. Approximate "heavy hitters" algorithms hain, par yahan ka tie niyam exact counts maangta hai.

**Revision card:** aise map me gino jis par bharosa ho; C++ me iska matlab splitmix64 plus clock offset, ya sort karke gino; bade count ya barabar count aur chhote tag par update karo; tags 64-bit rakho.

**Hash map tabhi O(1) hai jab keys phailti hain: jab tests tumhari keys chun sakte hain, to apna hash khud chuno.**
