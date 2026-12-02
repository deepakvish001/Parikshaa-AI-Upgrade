## Samasya

**Roll numbers ki 2 lists di hain, token register `a[1..n]` aur plate register `b[1..m]`. Agar har roll number dono me same number of times aata hai to `YES` print karo. Warna `NO` aur wo sabse chhota roll number print karo jiske 2 counts alag hain.**

```
Input:
4
7 3 7 5
4
5 7 3 3

Output:
NO 3
```

Roll 7 ke 2 tokens aur 1 plate hai. Roll 3 ka 1 token aur 2 plates hain. Roll 5 ka dono 1 hai. To rolls 3 aur 7 match nahi karte, aur unme chhota, 3, print hota hai.

Ginti ka idea ab purana hai. S3 me tumne `vote-tally-winner` me votes gine the aur `common-and-unique` me ids ke 2 sets compare kiye the, aur S4 me `poster-words-from-clippings` ne 2 frequency tables compare ki thi. Ye problem hashing traps chapter me ek alag wajah se hai: **seedha idea aasaan hai, aur iske liye sabse natural Java code aise galat hai jo har chhote test me pass ho jaata hai.** Hum dekhenge kyun, aur use pehle se kaise pehchaanein.

## Samasya samjho

Chalo dheere chalte hain aur apne shabdon me kehte hain ki "registers milte hain" ka matlab kya hai.

Order maayne nahi rakhta. Warden ke liye `9 40 12 40 12` aur `12 40 12 9 40` ek hi register hain. Jo maayne rakhta hai wo ek table hai: har roll number ke liye, wo kitni baar likha hai. 2 registers tab milte hain jab **unki 2 tables barabar hon**: same keys, aur har key ka same count.

Yahan ek chhupa hua case hai. Ek roll number sirf 1 register me ho sakta hai. Sample 3 me roll 150 ko plate mili par usne token kabhi nahi khareeda. Uska token count 0 hai, plate count 1, to wo alag hai. Jo hal sirf token register ki keys par ghoomta hai, wo 150 ko kabhi nahi dekhega.

Output ke 2 roop hain:

- `YES`, jab tables barabar hon.
- `NO x`, jahan `x` wo **sabse chhota** roll number hai jiske 2 counts alag hain. Input me pehla wala nahi, koi bhi nahi: value se sabse chhota.

Hal ka dhaancha:

```
read a, read b -> count every roll in a and in b -> find the smallest roll whose counts differ -> print YES or NO x
```

> **Note:** "Kya in 2 lists me same items hain?" jab items dohra sakte hain tab kabhi sets ka sawaal nahi hota. Poochho "same items, **same number of times**?" aur data structure khud mil jaata hai: har key ka count, har key ka haan/na nahi.

### Input ke baare me sawaal

- Kitni entries? **Har register me 10^5 tak,** aur 2 lengths alag ho sakti hain.
- Roll number kitna bada? **10^9 tak.** Ye `int` me fit hota hai, par 10^9 + 1 size ke seedhe counting array ka index banne ke liye bahut bada hai (wo 4 GB hai).
- Kya roll number dohra sakta hai? **Haan, bahut.** Ek roll poora register bhar sakta hai: 10^5 baar. To ek count 127 se kahin bada ho sakta hai. Ye number yaad rakho; is problem ki poori kahani yahi hai.

### Output ke baare me sawaal

- Kya jawab unique hai? **Haan.** Sabse chhota alag roll ek hi number hai.
- Kya `n ≠ m` par `YES` aa sakta hai? **Nahi.** Agar entries ki kul ginti alag hai, to kam se kam 1 count alag hai. Par `n = m` ka matlab `YES` nahi: sample 1 me 4 aur 4 hain aur phir bhi `NO 3` print hota hai.

Ab hal dhoondhte hain, aur phir jaal.

## Hal tak pahuncho

Chalo kuch cases haath se nikaalte hain.

**Example 1:** tokens `7 3 7 5`, plates `5 7 3 3` → `NO 3`.

**Kyun ye example?** 2 rolls alag hain, ulti dishaon me: 7 ka ek extra token hai, 3 ki ek extra plate. Dono registers ki length 4 hai, to length check kuch nahi batata. Aur input order me pehla alag roll 7 hai, jabki jawab 3 hai, to "jo pehli dikkat mile wo print karo" fail hota hai.

**Example 2:** tokens `12 40 12 9 40`, plates `9 40 12 40 12` → `YES`.

**Kyun ye example?** Same table, alag order me. Jo hal position se position compare karta hai (`a[i]` ko `b[i]` se) wo yahan `NO` kehta hai.

**Example 3:** tokens `100 200`, plates `200 150 100` → `NO 150`.

**Kyun ye example?** Roll 150 sirf plate register me hai. Jo hal token register ki keys par loop karta hai wo use kabhi nahi dekhta.

Chalo Example 1 par index 0 se shuru karte hain aur **differences** ki 1 table rakhte hain: har token par `+1`, har plate par `-1`.

- Token 7: `diff[7] = 1`. Token 3: `diff[3] = 1`. Token 7: `diff[7] = 2`. Token 5: `diff[5] = 1`.
- Plate 5: `diff[5] = 0`. Plate 7: `diff[7] = 1`. Plate 3: `diff[3] = 0`. Plate 3: `diff[3] = -1`.

Ant me `diff[7] = 1`, `diff[3] = -1`, `diff[5] = 0`. Jin keys ki value 0 nahi hai wo 7 aur 3 hain. Sabse chhoti 3 hai.

Observations:

- **2 tables theek tab barabar hain jab unka difference har jagah 0 ho.** Differences ka 1 map 2 maps aur ek comparison ka kaam kar deta hai.
- **Difference map ki keys dono registers ka union hain.** Example 3 me roll 150 ko sirf plate se `diff[150] = -1` milta hai, to wo chhoot nahi sakta.
- **Jawab ke liye sabse chhoti key chahiye,** to ya to ordered map par chalo (C++ `std::map`, Java `TreeMap`) ya hash map par running minimum rakho.

### Brute force

Sabse seedha sahi idea: har roll number jo kahin bhi aata hai, use dono registers me poore scan se gino.

```
for x in sorted(all different rolls):
    if count of x in a != count of x in b:
        print NO x and stop
print YES
```

Ye sahi hai: ye har roll ko badhte order me check karta hai, to jo pehla report karta hai wahi sabse chhota hai. Par har count ek poora scan hai. `d` alag rolls ke saath ye lagbhag `d · (n + m)` kadam karta hai. Limits par `d` 10^5 ho sakta hai aur `n + m = 2 · 10^5`, to ye **2 · 10^10 kadam** hain, 1 second ke liye bahut zyada. Chhote tests ke liye ye hamara `brute.py` hai.

### Optimal

Map se ek baar gino, phir map ko dekho.

Haath wale run ka difference map hi kaafi hai: `a` par 1 pass, `b` par 1 pass, keys par 1 pass. Hash map ke saath ye expected O(n + m) hai; ordered map ke saath O((n + m) log d). Dono yahan tez hain.

Ab jaal. Ye wo Java code hai jo zyaadatar log pehle likhte hain, 2 count maps ke saath:

```java
HashMap<Integer, Integer> ca = new HashMap<>(), cb = new HashMap<>();
for (int x : a) ca.merge(x, 1, Integer::sum);
for (int x : b) cb.merge(x, 1, Integer::sum);
for (int x : allRollsSorted) {
    if (ca.get(x) != cb.get(x)) {   // looks like a number comparison
        System.out.println("NO " + x);
        return;
    }
}
System.out.println("YES");
```

Ye saare 3 samples pass karta hai. Ye har wo test pass karta hai jisme har roll zyada se zyada 127 baar aata hai. **Par ye galat jawab deta hai!** Ise aisa register do jisme roll 1 dono me 128 baar aata hai, aur ye `NO 1` print karta hai.

**Aisa kyun hota hai?** Ek `HashMap<Integer, Integer>` `int` nahi rakh sakta. Wo `Integer` **objects** rakhta hai. `ca.get(x)` ek object ka reference lautata hai, aur 2 references par `!=` poochhta hai "kya ye 2 alag objects hain?", ye nahi ki "kya ye 2 alag numbers hain?". To ye kaam karta hi kyun hai? **Integer cache** ki wajah se. Jab Java `Integer.valueOf` se ek `int` ko box karta hai (jo autoboxing aur `Integer::sum` karte hain), to -128 se 127 tak ki har value ke liye ek shared, pehle se bana object lautata hai. `ca` me count 5 aur `cb` me count 5 bilkul ek hi cached object hain, to `!=` kehta hai "same". Count 128 cache ke bahar hai, to har map ko apna naya object milta hai, aur `!=` kehta hai "alag" jabki dono me 128 hai.

Isiliye ye bug itna ganda hai: chhote tests ise kabhi nahi dikha sakte. Contest me samples par `YES` dikhta hai, submit karte ho, aur test 17 par fail.

**Ise pehle se kaise pehchaanein:** jab bhi `==` ya `!=` likho aur ek taraf Java collection ka `get` ho, ya koi `Integer`, `Long`, `Double` variable, ruk jao. Values objects hain. Sab fixes chhote hain:

- Jaan boojhkar unbox karo: `int da = ca.getOrDefault(x, 0), db = cb.getOrDefault(x, 0);` phir `da != db`. 2 `int` values compare karna numbers compare karta hai.
- `!ca.get(x).equals(cb.get(x))` use karo, jo values compare karta hai (key na ho to `null` se bacho).
- `Objects.equals(ca.get(x), cb.get(x))` use karo, jo null-safe hai.
- Ya 2 maps se bacho: 1 difference map, aur uski value ko literal `0` se compare karo. `int d = e.getValue();` ke saath `d != 0` safe hai, kyunki ek taraf ka `int` Java ko doosri taraf unbox karne par majboor karta hai.

C++ me aisa jaal nahi hai: `std::map<int, int>` asli `int` values rakhta hai, aur `ca[x] != cb[x]` numbers compare karta hai. Yahan C++ ka jaal alag hai: missing key par `ca[x]` use value 0 ke saath **insert** kar deta hai. Is problem me ye nuksaan nahi karta, par jis map par loop chal raha hai use badha deta hai, to jis map ko iterate kar rahe ho us par `operator[]` mat lagao.

C++ ko yahan kaunsa map use karna chahiye? In tests ke liye `std::map` aur `std::unordered_map` dono theek hain, aur reference jaan boojhkar `std::map` use karta hai. 10^5 keys ke liye ye har lookup par lagbhag 17 comparisons leta hai, jo is size par kuch nahi, aur iske 2 tohfe hain: keys sorted nikalti hain, to sabse chhota alag roll seedha pehla wala hai, aur iska worst case guaranteed hai. Seedha `unordered_map<int, int>` friendly data par tez hai, par gcc ek `int` ko usi ke barabar hash karta hai aur use ek prime `p` ke liye bucket `x mod p` me rakhta hai. Agar test likhne wala hazaaron aise roll numbers chune jo sab us prime ke multiples hon, to sab 1 bucket me girte hain, aur har lookup ek lambi chain par chalta hai. Is chapter ki agli problems theek aise hi bani hain. Java ka `HashMap` is attack ke khilaaf zyada safe hai, kyunki Java 8 se bahut keys wala bucket ek chhote balanced tree me badal jaata hai; is problem me uski keemat boxing hai, buckets nahi.

To jo aadat banani hai wo ye hai: **hash map data par lagaaya gaya ek daav hai**. Jab input koi aisa likhta hai jo shayad chahta ho ki tum fail ho, to ya to hash ko unpredictable banao ya guaranteed bound wala structure use karo, jaise `std::map` ya sorting.

Doosra galat mod, kisi bhi language me, sets compare karna hai. Dono registers ko `set<int>` me daal kar compare karna tokens `4 4 9` aur plates `4 9 9` par `YES` kehta hai. Set har roll ki 1 copy rakhta hai aur counts bhool jaata hai, jo poora sawaal hi hain.

**C++: ek ordered difference map.**

```cpp
map<int, int> diff;
for (int x : a) diff[x]++;
for (int x : b) diff[x]--;
int smallest = -1;
for (auto& [x, d] : diff) {
    if (d != 0 && (smallest == -1 || x < smallest)) smallest = x;
}
if (smallest == -1) cout << "YES\n";
else cout << "NO " << smallest << "\n";
```

Kyunki `std::map` apni keys badhte order me chalata hai, `d != 0` wali pehli key pehle se sabse chhoti hai; `x < smallest` check isliye hai taaki yahi loop `unordered_map` ke saath bhi chale.

**Java: wahi, count ko `int` me unbox karke.**

```java
HashMap<Integer, Integer> diff = new HashMap<>();
for (int x : a) diff.merge(x, 1, Integer::sum);
for (int x : b) diff.merge(x, -1, Integer::sum);
int smallest = -1;
for (Map.Entry<Integer, Integer> e : diff.entrySet()) {
    int x = e.getKey();
    int d = e.getValue();
    if (d != 0 && (smallest == -1 || x < smallest)) smallest = x;
}
System.out.println(smallest == -1 ? "YES" : "NO " + smallest);
```

2 lines `int x = e.getKey();` aur `int d = e.getValue();` asli kaam karti hain: wahan se aage har comparison numbers ke beech hai.

**Ye sahi kyun hai?** Dono passes ke baad, dono me se kisi bhi register ke har roll `x` ke liye `diff[x]` barabar hai (`x` ke tokens) minus (`x` ki plates), aur registers theek tab milte hain jab ye sab 0 hon. Aakhri loop har key ko ek baar dekhta hai aur sabse chhoti key rakhta hai jiski value 0 nahi hai, jo theek wahi roll hai jo statement maangta hai.

## Code likho

Code se pehle sanity checks:

- Kya map ko **dono** registers se keys milti hain?
- Kya jawab **sabse chhota** alag roll hai, pehla mila hua nahi?
- Java me, kya har comparison `int` values ke beech hai (ya `equals` se)?
- Kya 10^5 baar aane wala roll handle hota hai? 10^5 ka count aaraam se `int` me fit hota hai.

[[code-tabs]]

Python, JavaScript aur Java hash map aur running minimum use karte hain. C++ `std::map` use karta hai, jo keys sorted rakhta hai. C ki standard library me map nahi hai, to wo dono registers sort karta hai aur sabse chhote roll se upar dono par saath chalta hai, har roll ko dono me ginta hai; pehla roll jiske 2 counts alag hon wahi jawab hai. Sorting wala ye tareeka kisi bhi language me accha fallback hai jab tumhe hash map par bharosa na ho, aur yahi is chapter ki theme hai.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur difference map ko bharte aur khaali hote dekhte hain.

[[visual:registers-dry-run]]

4 tokens `diff` ko upar dhakelte hain, 4 plates use neeche kheenchti hain, aur ant me 2 keys bachti hain jo 0 nahi hain: 7 ke saath 1 aur 3 ke saath -1. Chhota, 3, print hota hai.

**Time complexity:** hash map ke saath expected O(n + m), plus keys scan karne ke liye O(d); `std::map` ya sorting ke saath O((n + m) log d). 2 · 10^5 entries ke liye ye zyada se zyada kuch million kadam hain, brute force ke 2 · 10^10 ke saamne.

**Space complexity:** O(d), har alag roll number ke liye 1 map entry.

Dilchasp observations:

- **1 difference map 2 count maps se behtar hai.** Kam lookups, aur check ban jaata hai "kya ye 0 hai?", jisme galti karna mushkil hai.
- **Difference map ki keys dono lists ka union hain,** to jo rolls sirf 1 list me hain wo muft me mil jaate hain.
- **Integer cache Java bug ko chhote data par adrishya bana deta hai.** 127 tak ke counts reference se "sahi" compare hote hain; 128 nahi.
- **Ordered map sabse chhoti key muft me deta hai.** Hash map ko running minimum chahiye.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- Wo tests jahan 1 roll register ko 10^5 baar bharta hai, ya jahan sainkdon rolls dono registers me 128 ya zyada baar aate hain, Java ke `Integer` par `!=` ko pakadte hain. Kuch me ek bade roll par asli fark hai, to galat code uski jagah chhota roll print karta hai; baaki `YES` hain.
- Same rolls par alag counts wale tests (`4 4 9` ke against `4 9 9`) set comparison pakadte hain.
- Wo tests jahan iklauta fark ek aisa roll hai jo sirf plate register me hai, 1 register ki keys par loop pakadte hain.
- Wo tests jahan sabse chhota alag roll input me pehla nahi hai, "jo pehli dikkat mile wo print karo" pakadte hain.

Aam galtiyan:

- Java me 2 `Integer` objects ko `==` ya `!=` se compare karna.
- Counts ki jagah sets compare karna.
- Sirf pehle register ki keys par loop karna.
- Sabse chhote ki jagah input order me pehla alag roll print karna.
- Position se position compare karna, jaise order maayne rakhta ho.
- Java me `ca.get(x).equals(...)` call karna jab `x` `ca` me na ho, jo `NullPointerException` phenkta hai.

Related problems: S3 ki `boxed-score-equals` leaderboard par yahi Integer cache jaal dikhati hai, aur is chapter me `grid-point-key-lookup` aur `duplicate-segments-count` agle jaal par jaati hain, kai numbers se bani keys.

Interview follow-ups:

- **Agar roll numbers zyada se zyada 10^6 hote to?** Tab differences ka seedha `int` array kaam karta hai, bina map, bina boxing aur bina hashing ke.
- **Agar memory tight hai aur input badal sakte ho to?** Dono arrays sort karo aur saath chalo, jaise C reference karta hai: input ke alawa O(1) extra space.
- **Agar har alag roll print karna ho to?** `diff != 0` wali har key jama karo aur sort karo.
- **`Integer a = 127, b = 127; a == b` `true` kyun print karta hai, par 128 ke saath `false`?** Cache -128..127 ko dhakta hai. Upar ki seema JVM flag se badhaayi ja sakti hai, aur theek isiliye us par kabhi bharosa nahi karna chahiye.
- **Kya `Long` ke saath bhi yahi jaal hai?** Haan. `Long.valueOf` bhi -128..127 cache karta hai.
- **Agar entries 1-1 karke aayein, aur warden har entry ke baad jaanna chahe ki ab tak registers milte hain ya nahi?** Difference map aur 1 aur number rakho: abhi kitni keys 0 nahi hain. Har entry 1 key badalti hai, to wo us number ko sirf 1 se hila sakti hai. Registers theek tab milte hain jab wo 0 ho. Har update expected O(1) hai.

**Revision card:** 1 map `diff`: har token par +1, har plate par -1; jawab = `diff != 0` wali sabse chhoti key, warna `YES`. Java me `int` values compare karo ya `equals` use karo; `Integer == Integer` sirf cache ke andar, -128..127, sach hai.

**Jab Java collection se 2 numbers nikalte hain, wo pehle objects hain aur baad me numbers: compare karne se pehle unbox karo, aur 127 se bade counts ke saath test karo.**
