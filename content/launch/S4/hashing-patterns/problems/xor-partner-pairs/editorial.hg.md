## Samasya

**`n` badge codes `a[1..n]` aur ek key `x` di hai. Un pairs `i < j` ko gino jinme `a[i] XOR a[j] = x` ho.**

```
Input:
6 5
1 4 2 7 1 3

Output:
3
```

Kaam karne wale pairs hain badges 1 aur 2 (`1 XOR 4 = 5`), badges 2 aur 5 (`4 XOR 1 = 5`) aur badges 3 aur 4 (`2 XOR 7 = 5`). Koi aur pair 5 nahi deta, to jawab 3 hai.

## Samasya samjho

Turant code par mat koodo. Is problem me 1 anokha tool hai, XOR, aur 1 jaana-pehchaana task, pairs ginna. Agar XOR dagmagata lagta hai, to ginti bhi dagmagayegi, to chalo pehle XOR ko bilkul aam bana dete hain.

### XOR kya karta hai

XOR 2 numbers ke **bits** par kaam karta hai, ek baar me 1 position. Har position par wo 1 likhta hai agar 2 bits **alag** hain aur 0 agar wo **same** hain. C++, Java, Python aur JavaScript me ise `^` likhte hain.

`2 XOR 7` lo. Binary me 2 `010` hai aur 7 `111` hai:

```
  2 = 0 1 0
  7 = 1 1 1
XOR = 1 0 1   = 5
```

Pehle bits alag hain (0 aur 1), to 1. Beech ke bits dono 1 hain, to 0. Aakhri bits alag hain, to 1. Result `101` 5 hai. Isiliye example me badges 3 aur 4 lock kholte hain.

XOR ke 4 facts poori problem uthaate hain. Chaho to har ek ko chhote case par check karo.

- **`v XOR v = 0`.** Har bit khud se milta hai, to har bit "same" hai.
- **`v XOR 0 = v`.** 0 ke saath XOR kuch nahi badalta.
- **Order se fark nahi padta:** `p XOR q = q XOR p`, aur brackets hil sakte hain: `(p XOR q) XOR r = p XOR (q XOR r)`.
- **XOR khud ko undo karta hai.** Pehle 3 facts se: `(p XOR q) XOR q = p XOR (q XOR q) = p XOR 0 = p`.

Aakhri fact hi sab ki chaabi hai. Maano `p XOR q = x`. Dono taraf `p` se XOR karo: `p XOR p XOR q = p XOR x`, to `q = p XOR x`. Aur ulti taraf se, agar `q = p XOR x` to `p XOR q = x`. To:

**`p XOR q = x` theek tab jab `q = p XOR x`.**

Fixed `p` ke liye **theek 1** code hai jo uske saath pair banata hai: `p XOR x`. Hum ise `p` ka **partner** kahenge. Example me `x = 5` ke saath, 1 ka partner `1 XOR 5 = 4` hai, 2 ka partner `2 XOR 5 = 7` hai, aur 3 ka partner `3 XOR 5 = 6` hai. Codes me koi 6 nahi hai, to code 3 wale badge ka koi nahi.

> **Note:** "XOR khud ko undo karta hai" yahan wahi kaam karta hai jo 2-sum problem me "`T - v`" karta hai. 2-sum me `v` ka partner `T - v` hai. Yahan `v` ka partner `v XOR x` hai. Dono cases me har value ka theek 1 partner hai, aur yahi map lookup ko mumkin banata hai.

### Hum kya ginte hain

Hum **positions ke pairs** `i < j` ginte hain. 2 badges par same code ho sakta hai, aur har badge apni position hai. Codes `1 4 2 7 1 3` ke saath, code 1 positions 1 aur 5 par hai, to position 2 ka code 4 dono ke saath pair banata hai. Ye 2 pairs dete hain, 1 nahi.

Khaas case hai **`x = 0`**. Tab `p` ka partner `p XOR 0 = p` khud hai. To `x = 0` ke saath sawaal ban jaata hai "kitne badge pairs par **barabar** codes hain?" Badge kabhi khud se pair nahi banata, kyunki pair ko `i < j` chahiye.

Hal ka dhaancha, hal jaanne se pehle:

```
read x and the codes -> for each badge: partner = code XOR x -> count earlier badges with the partner code -> add up
```

### Input ke baare me sawaal

- Kitne badges? **1 se 2 · 10^5 tak.** 1 badge ke saath koi pair nahi, to jawab 0 hai.
- Code kitna bada? **0 se 2^30 - 1 tak** (lagbhag 1.07 · 10^9). To code 32-bit `int` me fit hota hai, aur 2 codes ka koi bhi XOR bhi: XOR kabhi aisa bit nahi banata jo dono numbers me se kisi me nahi tha.
- Kya `x` 0 ho sakta hai? **Haan.** Tab hum barabar codes ke pairs ginte hain.
- Kya codes dohra sakte hain? **Haan,** aur repeats hi bade jawab banate hain.
- Kya badges ka order maayne rakhta hai? **Nahi.** Hum positions ke pairs ginte hain, aur `a[i] XOR a[j]` wahi hai jo `a[j] XOR a[i]`. Badges ko shuffle karne se same jawab aata hai. Yahi aazaadi C reference ko pehle codes sort karne deti hai.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? `x = 0` aur saare `2 · 10^5` codes barabar hon, to har pair ginta hai: `200000 · 199999 / 2 = 19999900000`, lagbhag `2 · 10^10`. Ye **`2^31 - 1` se kahin upar** hai, isliye ginti 64-bit honi chahiye.
- Kya jawab 0 ho sakta hai? **Haan,** jaise jab `x` me aisa bit ho jo kisi code me nahi.
- Kya jawab unique hai? **Haan,** ye ek ginti hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `x = 5`, codes `1 4 2 7 1 3` → 3.

**Kyun ye example?** Code 1 do baar aata hai, to code 4 wala 1 badge 2 pairs banata hai. Code 3 ka koi partner nahi. Aur pairs ki 2 kismein, `1, 4` aur `2, 7`, dikhati hain ki har code ka partner alag hai.

**Example 2:** `x = 0`, codes `3 3 8 3 8` → 4.

**Kyun ye example?** `x = 0` ke saath har code apna partner khud hai. Code 3 wale 3 badges 3 pairs banate hain aur code 8 wale 2 badges 1 pair: kul 4. Ye example us hal ko pakadne ke liye bana hai jo badge ko khud se pair hone deta hai.

**Example 3:** `x = 8`, codes `1 2 3 4` → 0.

**Kyun ye example?** 8 binary me `1000` hai, aur har code 8 se chhota hai, to uska 4th bit 0 hai. Aise 2 codes ke XOR me bhi wahan 0 hai, to wo kabhi 8 nahi ho sakta. Koi pair kaam nahi karta, aur hume 0 print karna hai.

Chalo Example 1 par index 0 se shuru karte hain aur pairs saade tareeke se check karte hain. Badge 1 (code 1) apne baad ke badges ke against: `1 XOR 4 = 5` haan, `1 XOR 2 = 3`, `1 XOR 7 = 6`, `1 XOR 1 = 0`, `1 XOR 3 = 2`. 1 pair. Badge 2 (code 4): `4 XOR 2 = 6`, `4 XOR 7 = 3`, `4 XOR 1 = 5` haan, `4 XOR 3 = 7`. 1 pair. Badge 3 (code 2): `2 XOR 7 = 5` haan, `2 XOR 1 = 3`, `2 XOR 3 = 1`. 1 pair. Badge 4 (code 7): `7 XOR 1 = 6`, `7 XOR 3 = 4`. Badge 5 (code 1): `1 XOR 3 = 2`. Total 3.

Humne 3 pairs dhoondhne ke liye 15 XORs kiye. Lagbhag saara kaam un pairs ko check karne me gaya jinka koi chance nahi tha. Partner fact kehta hai ki unhe try karne ki zarurat hi nahi: code 4 wale badge 2 ke liye, sirf ek code kaam kar sakta hai, `4 XOR 5 = 1`, to bas ye jaanna hai ki **pehle kitne 1 aaye**.

Observations:

- **Har code ka theek 1 partner code hai,** `code XOR x`. To "saare pairs dhoondho" ban jaata hai "1 value dekho".
- **Diye gaye code wale pehle ke badges ginna frequency map ka sawaal hai,** jiska jawab average me O(1) me milta hai.
- **Repeats guna hote hain.** `x = 5` ke saath code 1 wale 3 badges aur code 4 wale 2 badges `3 · 2 = 6` pairs banate hain. Map ise bina khaas code ke sambhal leta hai.
- **`x = 0` task ko barabar pairs me badal deta hai,** aur order "pehle gino, phir jodo" badge ko khud se pair hone se rokta hai.

### Brute force

```
pairs = 0
for i = 1 to n:
    for j = i + 1 to n:
        if (a[i] XOR a[j]) == x:
            pairs = pairs + 1
print pairs
```

Ye saaf taur par sahi hai: har pair `i < j` theek ek baar check hota hai, statement ki theek condition se.

Ye kitna slow hai? Ye `n · (n - 1) / 2` pairs check karta hai, `n = 2 · 10^5` ke liye lagbhag **2 · 10^10**. Har check 1 XOR aur 1 comparison hai, to C++ me bhi ye second me lagbhag 10^9 simple steps se kahin zyada hai. Hamare tests theek isi size ke hain, aur is loop ka C++ version 1 second ki limit ke against kai second chalta hai. Python me ye chhote tests ke liye achha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Yahan brute force galat nahi, bas slow hai. TLE ki ye sabse aam wajah hai: ek sahi idea jo `n^2` kaam karta hai jab `n` 2 · 10^5 ho. Code se pehle sabse bade `n` par loop counts ka guna karo.

### Optimal

Badges par baayein se daayein ek map `cnt` ke saath chalo jo code se "ab tak kitne badges par ye hai" batata hai. Badge `j` ke liye:

1. Uska partner code `need = a[j] XOR x` nikalo.
2. Code `need` wala har pehle ka badge badge `j` ke saath pair banata hai, to `cnt[need]` jawab me jodo.
3. **Phir** badge `j` ko map me daalo: `cnt[a[j]] += 1`.

Har pair `(i, j)` theek ek baar gina jaata hai, jab loop uske daayein sire `j` par hota hai.

Chalo Example 1 (`x = 5`) chalaate hain. `cnt` khaali shuru hota hai aur `pairs = 0`.

- Badge 1, code 1: `need = 1 XOR 5 = 4`. `cnt[4] = 0`. `pairs = 0`. Ab `cnt = {1: 1}`.
- Badge 2, code 4: `need = 4 XOR 5 = 1`. `cnt[1] = 1`. `pairs = 1`. Ab `cnt = {1: 1, 4: 1}`.
- Badge 3, code 2: `need = 2 XOR 5 = 7`. `cnt[7] = 0`. `pairs = 1`. Ab `cnt` me `2: 1` bhi hai.
- Badge 4, code 7: `need = 7 XOR 5 = 2`. `cnt[2] = 1`. `pairs = 2`. Ab `cnt` me `7: 1` bhi hai.
- Badge 5, code 1: `need = 1 XOR 5 = 4`. `cnt[4] = 1`. `pairs = 3`. Ab `cnt[1] = 2`.
- Badge 6, code 3: `need = 3 XOR 5 = 6`. `cnt[6] = 0`. `pairs = 3`.

Hum 3 print karte hain, haath wale check jaisa hi, 15 XOR checks ki jagah 6 lookups se.

Ab Example 2 (`x = 0`), jahan partner code khud hai.

- Badge 1, code 3: `need = 3`. `cnt[3] = 0`. `pairs = 0`. Phir `cnt[3] = 1`.
- Badge 2, code 3: `need = 3`. `cnt[3] = 1`. `pairs = 1`. Phir `cnt[3] = 2`.
- Badge 3, code 8: `need = 8`. `cnt[8] = 0`. `pairs = 1`. Phir `cnt[8] = 1`.
- Badge 4, code 3: `need = 3`. `cnt[3] = 2`. `pairs = 3`. Phir `cnt[3] = 3`.
- Badge 5, code 8: `need = 8`. `cnt[8] = 1`. `pairs = 4`. Phir `cnt[8] = 2`.

Hum 4 print karte hain. Dekho steps 2 aur 3 ke order ne kya kiya: jab badge 2 ne code 3 dhoondha, map me sirf badge 1 tha, badge 2 khud nahi. Agar hum pehle badge jodte aur phir dekhte, to badge 2 khud ko dhoondh leta, aur har badge 1 nakli pair jodta.

Isi total ko dekhne ka ek doosra tareeka hai, aur ye achha self-check hai. Codes ko **partner groups** me daalo: code `v` aur uska partner `v XOR x` saath hain, kyunki `v XOR x` ka partner `v XOR x XOR x = v` phir se hai. To partnership dono taraf jaati hai, aur har code zyada se zyada 2 alag codes ke theek 1 group me baithta hai. Agar `x ≠ 0`, to group `{v, v XOR x}` `cnt[v] · cnt[v XOR x]` pairs deta hai: pehle code wala har badge doosre code wale har badge ke saath pair banata hai. Agar `x = 0`, to har group ek akela code hai, aur wo `cnt[v] · (cnt[v] - 1) / 2` pairs deta hai, barabar codes ke pairs. Example 1 me groups hain `{1, 4}` `2 · 1 = 2` pairs ke saath, `{2, 7}` `1 · 1 = 1` pair ke saath, aur `{3, 6}` `1 · 0 = 0` pairs ke saath: kul 3. Example 2 me groups hain `{3}` `3 · 2 / 2 = 3` pairs ke saath aur `{8}` `2 · 1 / 2 = 1` pair ke saath: kul 4. Dono walk se milte hain.

Ye nazariya ye bhi samjhata hai ki jawab itna bada kyun ho sakta hai. `x ≠ 0` ke saath, agar aadhe badges par `u` ho aur aadhe par `u XOR x`, to jawab `(n / 2) · (n / 2)` hai, `n = 2 · 10^5` ke liye lagbhag 10^10. `x = 0` aur saare codes barabar hon to ye `n · (n - 1) / 2` hai, lagbhag 2 · 10^10. Dono 32 bits se kahin aage hain, aur hamare tests me dono shapes hain.

**Count array kyun nahi?** Lesson ne kaha tha ki saada array map ko tab haraata hai jab keys chhoti aur ghani hon. Yahan code 2^30 - 1 tak kuch bhi ho sakta hai, to code se index hone wale array ko lagbhag 1.07 · 10^9 boxes chahiye, 4 GB `int`s. Map sirf wahi codes rakhta hai jo sach me aate hain, zyada se zyada 2 · 10^5. Agar codes 2^16 se neeche hote, to array behtar choice hota; neeche ka ek interview follow-up is par wapas aata hai.

**Ye sahi kyun hai?** Koi bhi pair `i < j` lo jisme `a[i] XOR a[j] = x`. Partner fact se, `a[i] = a[j] XOR x`, jo step `j` par `need` hai. Jab loop `j` par pahunchta hai, badge `i` pehle se code `a[i]` ke neeche map me hai, to wo `cnt[need]` ke andar hai, aur pair gina jaata hai. Badge `j` khud abhi map me nahi hai, to wo kabhi khud ke saath nahi gina jaata. Jis pair me `a[i] XOR a[j] ≠ x` hai usme `a[i] ≠ need`, to wo kabhi nahi gina jaata. Har kaam karne wala pair ek baar gina jaata hai aur kuch aur nahi.

Ab lalchane wale galat mod.

Pehla galat mod hai **"sab gino, phir aadha karo"**. Ye saaf dikhta hai: pehle saare codes ka poora map banao, phir har badge ke liye `cnt[a[i] XOR x]` jodo, aur ant me 2 se divide karo, kyunki har pair dono siron se dekha gaya. Example 1 par ye chalta hai. Badge 1 (code 1) 4 dhoondhta hai aur 1 paata hai. Badge 2 (code 4) 1 dhoondhta hai aur 2 paata hai. Badge 3 (code 2) 7 dhoondhta hai aur 1 paata hai. Badge 4 (code 7) 2 dhoondhta hai aur 1 paata hai. Badge 5 (code 1) 4 dhoondhta hai aur 1 paata hai. Badge 6 (code 3) 6 dhoondhta hai aur 0 paata hai. Total 6 hai, aadha 3. Sahi. Ab `x = 0` ke saath Example 2: har badge apna code dhoondhta hai, aur poore map me **badge khud bhi shaamil hai**. Code 3 wale badges har ek 3 paate hain, code 8 wale har ek 2: `3 + 3 + 2 + 3 + 2 = 13`, aadha (neeche round karke) 6. **Par ye galat jawab deta hai!** Sahi jawab 4 hai. Self-matches ne 5 nakli hits jode. Seekh: "ant me aadha karo" sirf tab safe hai jab koi cheez khud se pair na ban sake. `x = 0` ke saath ye fail hota hai. Pehle-gino-phir-jodo har `x` ke liye bina khaas case ke ye problem taal deta hai.

Agar tumhe 2-pass version pasand hai, to ise theek kiya ja sakta hai: jab `x = 0`, aadha karne se pehle `n` ghatao (har badge ne khud ko ek baar paaya). C reference theek yahi karta hai, kyunki wo map ki jagah sorted array se ginta hai. Par 1-pass version ko kisi marammat ki zarurat nahi.

Doosra galat mod hai **32-bit jawab**. Har code aur map ka har count `int` me fit hota hai, aur har jagah `int` lagane ki aadat mazboot hai. Par pairs ki ginti 19999900000 ho sakti hai. Java me `int` chupchaap wrap hota hai aur galat number print karta hai; C++ me signed overflow undefined behaviour hai. `pairs` ke liye `long long` ya `long` use karo.

Teesra galat mod hai **`^` ki precedence**. C, C++ aur Java me `==` `^` se zyada kas ke bandhta hai. To `a[i] ^ a[j] == x` ka matlab hai `a[i] ^ (a[j] == x)`. C++ me ye compile hota hai aur chupchaap bakwaas nikaalta hai; Java me ye compile nahi hota, kyunki `int` ko `boolean` se XOR nahi kar sakte. Hamesha `(a[i] ^ a[j]) == x` likho. Hamare map solution me XOR `need = a[i] ^ x` me akela khada hai, to jaal nahi aata, par brute force ko brackets chahiye.

> **Note:** C, C++ aur Java me bit operators `&`, `|` aur `^` `==` se dheele bandhte hain. Compare hone wale har bit expression ke chaaron taraf brackets lagao.

**C++: `unordered_map` ke saath 1 pass.**

```cpp
unordered_map<long long, int> cnt;
cnt.reserve(2 * n + 1);
long long pairs = 0;
for (int i = 0; i < n; i++) {
    long long need = a[i] ^ x;
    auto it = cnt.find(need);
    pairs += (it == cnt.end() ? 0 : it->second);
    cnt[a[i]]++;
}
cout << pairs << "\n";
```

Lookup ke liye hum `cnt[need]` ki jagah `find` use karte hain. Dono sahi ginti dete hain, par `cnt[need]` har us partner ke liye value 0 ke saath nayi key daal deta hai jo maujood nahi. 2 · 10^5 badges ke saath ye bekaar me map ka size double kar sakta hai. `reserve` pehle se jagah bana deta hai, taaki badhte waqt map baar baar rehash na ho.

**Java: wahi `HashMap<Integer, Integer>` ke saath.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>(2 * n + 1);
long pairs = 0;
for (int i = 0; i < n; i++) {
    int need = a[i] ^ x;
    pairs += cnt.getOrDefault(need, 0);
    cnt.merge(a[i], 1, Integer::sum);
}
System.out.println(pairs);
```

`getOrDefault` kuch daale bina 0 lautata hai, aur `merge(a[i], 1, Integer::sum)` ka matlab hai "naya ho to 1 rakho, warna 1 jodo". Codes 2^30 se neeche hain, to unke liye `int` kaafi hai; sirf `pairs` ko `long` chahiye. Java har key ko `Integer` me box karta hai, jo C++ se slow hai, par 2 · 10^5 operations phir bhi 2 second ki limit ke kaafi andar hain.

## Code likho

Poore programs se pehle sanity checks:

- Kya partner `a[i] XOR x` hai, lookup se pehle nikala hua?
- Kya lookup badge ko map me daalne se **pehle** hota hai?
- Kya `pairs` 64-bit hai?
- Kya `x = 0` bina self-pairs ke barabar codes ginta hai?
- Kisi bhi comparison me, kya XOR brackets me hai?

[[code-tabs]]

Python, C++, Java aur JavaScript programs map ke saath 1 pass karte hain: partner ka count dekho, jodo, phir badge gino. JavaScript me `^` 32-bit integers par kaam karta hai, jo 2^30 se neeche ke codes ke liye exact hai, aur jawab 2^53 se neeche rehta hai, to saada Number use rakh leta hai. C program ke paas map nahi hai: wo codes sort karta hai, har code ke partners ki ginti 2 binary searches se nikaalta hai, `x = 0` par `n` self-matches hatata hai, aur total aadha karta hai.

Submit karne se pehle 4 chhote inputs haath se chalao, kyunki har ek loop ki 1 line check karta hai. Akela badge 0 print kare: jab wo dekhta hai map khaali hai. `x = 0` ke saath 2 barabar codes 1 print karein: doosra badge pehle ko paata hai, aur koi khud ko nahi paata. `x = 5` ke saath codes `0` aur `5` 1 print karein: 0 ek asli code hai, aur uska partner `0 XOR 5 = 5` hai, to jo hal 0 ko "gaayab" maanta hai wo yahan fail hota hai. Aur Example 3 0 print kare: har lookup chook jaata hai. Agar saare 4 milte hain, to steps ka order aur partner formula sahi hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har badge ko apna partner dhoondhte dekhte hain.

[[visual:xor-dry-run]]

Badge 2 code 1 wala 1 pehle ka badge paata hai, badge 4 code 2 wala badge paata hai, aur badge 5 code 4 wala badge paata hai. `pairs` 0, 1, 1, 2, 3, 3 badhta hai.

**Time complexity:** average me O(n): har badge par 1 lookup aur 1 update. `n = 2 · 10^5` ke liye ye lagbhag 4 · 10^5 map operations hain, brute force ke 2 · 10^10 XOR checks ke against. C ka sort wala version O(n log n) hai.

**Space complexity:** map ke liye O(n).

Dilchasp observations:

- **XOR khud ko undo karta hai,** to `p XOR q = x` ban jaata hai `q = p XOR x`: har code ka 1 partner, O(1) me mila.
- **Ye alag operation wala 2-sum hai.** Koi bhi operation jo undo ho sake, jaise `+` ke saath `-` ya XOR ke saath XOR, wahi "partner dekho" pattern deta hai.
- **`x = 0` self-partner wala case hai,** aur pehle-gino-phir-jodo ise bina `if` ke sambhalta hai.
- **Jawab `n^2` ki tarah badhta hai,** isliye use 64 bits chahiye jabki har code 32 me fit hota hai.
- **`x` ka aisa bit jo kisi code me nahi jawab ko 0 bana deta hai,** kyunki XOR bits nahi bana sakta.

Humne kaise test kiya:

- Har pair check karne wale brute force ne har chhota test check kiya.
- `x = 0` aur kai dohraaye codes wale tests bina self-match fix wale "sab gino, phir aadha karo" ko pakadte hain.
- `x = 0` ke saath 2 · 10^5 tak barabar codes wale tests 19999900000 dete hain aur 32-bit jawab pakadte hain.
- 2 · 10^5 badges wale tests brute force se 2 · 10^10 checks karwaate hain, to uska time khatam ho jaata hai.
- Wo tests jahan `x` me har code se upar ka bit hai 0 dete hain, aur 2^30 ke paas ke codes wale tests poori range check karte hain.
- Wo tests jahan aadhe badges par `u` aur aadhe par `u XOR x` hai `x ≠ 0` ke saath lagbhag 10^10 pairs dete hain.

Aam galtiyan:

- Partner dekhne se pehle badge ko map me daal dena, to `x = 0` ke saath wo khud se pair banata hai.
- Pehle poora map banana aur self-matches hataaye bina aadha karna.
- Jawab `int` me rakhna.
- Bina brackets ke `a ^ b == x` likhna.
- C++ me lookups ke liye `cnt[need]` use karna aur map ko bekaar zero entries se bharna.
- Count array try karna: codes 2^30 tak jaate hain, to array ko lagbhag 10^9 boxes chahiye.

Is chapter ki related problems: `tiffin-pair-earliest` (`T - v` ke saath wahi partner lookup), `sum-divisible-pairs-count` (partner ek remainder hai), aur `matching-jersey-pairs` (barabar values ke pairs, is problem ka `x = 0` case).

Interview follow-ups:

- **Agar `a[i] XOR a[j] ≤ x` wale pairs ginne hon, barabar nahi?** Ab koi akela partner nahi. Codes ka binary trie, upar se bit by bit chal kar, har badge par O(30) me unhe ginta hai.
- **Agar kisi pair ka sabse bada XOR chahiye?** Phir binary trie: har code ke liye trie par chalo aur jab bhi ulta bit maujood ho use chuno.
- **Agar `a[i] + a[j] = x` wale pairs gino?** Wahi pattern partner `x - a[i]` ke saath: wo 2-sum hai.
- **Agar pairs ko zyada se zyada `k` positions door bhi hona ho?** Pichhle `k` badges ki sliding window ke liye map rakho, naya badge jodo aur jaane wala hatao.
- **Agar codes 2^16 se neeche hon?** 65536 boxes ka count array map ko haraata hai, aur code ka partner bhi 2^16 se neeche rehta hai, kyunki XOR naye bits nahi banata.

**Revision card:** `v` ka partner `v XOR x` hai (XOR khud ko undo karta hai); codes par chalo, `pairs += cnt[v XOR x]`, phir `cnt[v] += 1`; 64-bit jawab; `x = 0` ka matlab barabar codes; `^` ke chaaron taraf brackets; O(n).

**Jab har value ka theek 1 partner ho, to use dhoondho mat: nikalo, pehle aaye hue ke map me dekho, aur sirf tab current value jodo.**
