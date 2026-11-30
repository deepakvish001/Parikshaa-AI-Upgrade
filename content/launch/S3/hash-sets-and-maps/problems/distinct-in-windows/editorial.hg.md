## Samasya

**`n` flavour codes aur window size `k` diye hain; `k` lagataar codes ki har window me kitne alag codes hain, print karo.**

```
Input:
7 3
5 5 8 3 8 1 1

Output:
2 3 2 3 2
```

3 boxes ki 5 windows hain. 1st window hai 5, 5, 8: code 5 2 baar aata hai par flavour 1 hi hai, to isme 2 alag codes hain. 2nd window hai 5, 8, 3: 3 alag codes. Phir 8, 3, 8 me 2, phir 3, 8, 1 me 3, aur aakhri window 8, 1, 1 me 2.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Window matlab `k` codes ek line me.** Ye kisi box se shuru hoti hai aur agle `k` boxes leti hai, beech me koi gap nahi. 1st window box 1 se shuru hoti hai, 2nd box 2 se, aur aakhri window box `n` par khatam hoti hai.
- **Windows `n − k + 1` hain.** Window box 1, 2, aur aise hi box `n − k + 1` tak shuru ho sakti hai. Uske baad kaafi boxes nahi bachte. To `n = 7` aur `k = 3` ke liye 5 windows hain, aur `k = n` ke liye bilkul 1.
- **"Alag codes" matlab har code ek baar gino.** Codes 8, 3, 8 wali window me 2 alag codes hain, 3 nahi. Doosre shabdon me, window ka jawab uske codes ke **set** ka size hai.
- **Code 10^9 tak bada ho sakta hai.** Code ko size 10^9 ke array ka index nahi bana sakte; usme gigabytes memory lagegi. Yahi kaam hash map ka hai: wo sirf wahi codes rakhta hai jo sach me aate hain.

Hal pata nahi, par dhaancha pata hai:

```
read the codes -> keep some summary of the current window -> move the window 1 step at a time
```

> **Note:** 2 padosi windows lagbhag sab kuch share karti hain. Box 2 se shuru hone wali window me wahi codes hain jo box 1 wali me, bas wo box 1 kho deti hai aur box `k + 1` paa leti hai. Jab ek window ka kaam pichhli window ka zyada tar kaam dohrata hai, to dobara shuru karne ki jagah update karne ka tareeka dhoondho.

### Input ke sawaal

- Kitne codes? **1 se 8 · 10^4 tak.**
- `k` kitna bada? **1 se `n` tak.** To window ek akela box bhi ho sakti hai, ya saare boxes.
- Code kitna bada? **1 se 10^9 tak.** Ye 32-bit `int` me aata hai, jiski sabse badi value 2147483647 hai. Hum codes ko kabhi jodte ya guna nahi karte; sirf compare karte hain aur keys ki tarah use karte hain. To kuch overflow nahi ho sakta.

### Output ke sawaal

- Kitne numbers? **`n − k + 1`**, sab 1 line me, ek-ek space se alag.
- Jawab kitna bada ho sakta hai? **Zyada se zyada `k`**, jab window ka har code alag ho. Kam se kam 1, kyunki window kabhi khaali nahi hoti.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** `n = 7`, `k = 3`, codes `5 5 8 3 8 1 1` → `2 3 2 3 2`.

**Kyun ye example?** Window ke andar codes repeat hote hain (5, 5 aur 8, 8 aur 1, 1). Aur jab window aage badhti hai, to kabhi kabhi jo code nikalta hai uski ek copy window ke andar bachi rehti hai. Jab 1st window 5, 5, 8 badal kar 5, 8, 3 banti hai, to box 1 wala 5 nikalta hai, par box 2 wala 5 rehta hai. Jo idea copies ko bhool jaaye, wo theek yahin toot-ta hai.

**Example 2:** `n = 4`, `k = 1`, codes `1000000000 7 7 1000000000` → `1 1 1 1`.

**Kyun ye example?** `k = 1` me har window 1 box hai, to har jawab 1 hai, chahe 2 windows same code dikhayein. Isme sabse bada code, 10^9, bhi hai, to jo hal codes ko array index ki tarah use kare wo turant fail hota hai.

**Example 3:** `n = 5`, `k = 5`, codes `6 2 6 2 6` → `2`.

**Kyun ye example?** Yahan `k = n` hai, to sirf 1 window hai aur sirf 1 number print karna hai. Jo loop 1 se galat ho, wo yahan 0 numbers ya 2 numbers print karta hai.

Example 1 me humne haath se kya kiya? 1st window ke liye humne teeno, yaani 3 codes dekhe. Par 2nd window ke liye dobara shuru nahi kiya. Humne kaha: "5 nikla, 3 aaya." Phir 2 chhote sawaal poochhe:

- Jo code nikla, kya wo abhi bhi window me hai? Agar haan, to alag codes ki ginti nahi ghatti.
- Jo code aaya, kya wo window ke liye naya hai? Agar haan, to ginti 1 badhti hai.

Dono sawaalon ka jawab tez dene ke liye ye jaanna kaafi nahi ki window me **kaunse** codes hain. Hume jaanna hoga ki har code window me **kitni baar** hai. Ye frequency map hai: code → count.

Observations:

- Window ko 1 step right le jaana 2 events hain: left end wala code nikalta hai, aur right end par 1 naya code aata hai.
- Agar hum current window ke liye `count[code]` rakhein, to dono events me har ek 1 update hai.
- Alag codes ki ginti un codes ki ginti hai jinka count kam se kam 1 hai.
- Agar jaise hi kisi code ka count 0 ho, hum use map se **erase** kar dein, to map ki har key ka count kam se kam 1 hai. Tab jawab bas map ka size hai.

Wo aakhri step sahi kyun hai? Ise ek niyam samjho jo hum har update ke baad sach rakhte hain: "map me theek current window ke codes hain, har ek apne count ke saath, aur count 0 wali koi key nahi". Shuru me map khaali hai aur window bhi khaali, to niyam sach hai. Code jodne par uska count badhta hai, aur key na ho to ban jaati hai. Code hataane par uska count ghatta hai, aur agar count 0 tak pahunche to hum key erase karte hain. Dono steps ke baad bhi niyam sach hai. To har pal map ki keys theek window ke alag codes hain, aur keys ki ginti hi jawab hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Har window ke liye uske `k` codes ek naye, khaali set me daalo, aur set ka size print karo. Set har value ek baar rakhta hai, jo theek "har code ek baar gino" hai.

```
for start = 0 to n - k:
    seen = empty set
    for j = start to start + k - 1:
        add code[j] to seen
    print size of seen
```

Ye saaf sahi hai. Par kaam kitna hai? `n − k + 1` windows hain, aur har ek `k` inserts karti hai. Yaani `(n − k + 1) · k` inserts. `k = 1` ke liye ye sirf `n` hai. `k = n` ke liye bhi `n`. Sabse bura case beech me hai: `n = 8 · 10^4` aur `k = 4 · 10^4` se lagbhag `4 · 10^4 · 4 · 10^4 = 1.6 · 10^9` inserts hash set me hote hain. Har insert hash nikaalta hai, bucket dhoondhta hai aur keys compare karta hai, to C++ me bhi isme kai seconds lagte hain. Limit 1 second hai, to ye program bade tests par Time Limit Exceeded paata hai.

Phir bhi ye kaam ka hai. Chhote tests par ye itna seedha hai ki hum is par bharosa karte hain, aur tez hal ko jaanchne me use karte hain.

Ek lalchane wala sudhaar hai 1 hi set rakhna aur use slide karna: naya code jodo, aur nikalne wala code erase karo. Example 1 par try karte hain. 1st window se set {5, 8} banta hai, size 2. Sahi. Ab box 4 (code 3) aata hai aur box 1 (code 5) nikalta hai. Hum 3 jodte hain aur 5 erase karte hain. Set {8, 3} ban jaata hai, size 2. **Lekin ye galat jawab deta hai!** 2nd window hai 5, 8, 3, aur sahi jawab 3 hai. Box 2 wala 5 abhi bhi window ke andar hai, par set me 5 ki sirf 1 copy thi, to use erase karke humne ek aisa code phenk diya jo abhi bhi wahan hai. Set jaanta hai "kya ye code hai?" par ye nahi ki "kitni copies?". Isliye hume counts chahiye.

### Optimal

Code se count tak ka ek hash map `cnt` rakho, sirf current window ke liye.

```
cnt = empty map
for i = 0 to n - 1:
    cnt[code[i]] += 1                  # code i joins
    if i >= k:
        y = code[i - k]                # code i - k leaves
        cnt[y] -= 1
        if cnt[y] == 0:
            erase y from cnt
    if i >= k - 1:
        print size of cnt              # the window is boxes i - k + 1 .. i
```

Index `i` window ka right end hai. Jab `i = k − 1` ho, window 1st baar bhar jaati hai, to tab se hum print karte hain. Jab `i ≥ k` ho, window abhi 1 lambi ho gayi hai, to index `i − k` wala code nikalta hai. `k = 3` ke saath jaancho: `i = 3` par index 0 wala code nikalta hai, aur window indexes 1, 2, 3 hai. Sahi.

Har step zyada se zyada 1 insert, 1 lookup aur 1 erase karta hai. Hash map inme se har kaam average O(1) time me karta hai: wo key ka hash nikaal kar bucket chunta hai aur sirf usi bucket ke andar dekhta hai. To poora loop average O(n) hai, lagbhag 8 · 10^4 steps, har ek me kuch operations.

Ab har language ko dhyan se dekhte hain, kyunki ye chapter library ko achhe se use karne ke baare me hai.

**C++: `unordered_map<int, int>`.** Jodna hai `cnt[a[i]]++`. Yahan `operator[]` sahi tool hai: agar code nahi hai, to wo key value 0 ke saath banata hai, aur phir `++` use 1 bana deta hai. Write ke liye hume theek yahi chahiye. Nikalne wale code ke liye hum `find` use karte hain:

```cpp
auto it = cnt.find(a[i - k]);
if (--it->second == 0) cnt.erase(it);
```

`find` entry ka iterator lautata hai. Hum iterator se count ghataate hain aur usi iterator se erase karte hain, to key ka hash sirf ek baar banta hai. Nikalne wala code hamesha map me hota hai, kyunki wo `k` steps pehle aaya tha aur uska count kam se kam 1 hai, to yahan `it` kabhi `end()` nahi hota.

> **Note:** C++ me `cnt[key]` kabhi bhi bekasoor read nahi hai. Agar key nahi hai, to ye key ko value 0 ke saath **insert** kar deta hai. To kisi missing code par `if (cnt[y] == 0)` jaisa check chupchaap `y` ko map me jod deta hai, aur `cnt.size()` 1 badh jaata hai. Sirf dekhne ke liye `cnt.find(y)` ya `cnt.count(y)` use karo. `[]` tabhi use karo jab likhna ho.

**Java: `HashMap<Integer, Integer>`.** Jodna hai `cnt.merge(a[i], 1, Integer::sum)`: key na ho to 1 store karta hai, warna purana count plus 1. Nikalne wale code ka count padhte hain, phir ya to key hataate hain ya chhota count store karte hain:

```java
int c = cnt.get(y) - 1;
if (c == 0) cnt.remove(y);
else cnt.put(y, c);
```

Yahan `cnt.get(y)` safe hai kyunki `y` pakka map me hai. Agar pakka na ho, to `cnt.getOrDefault(y, 0)` us `NullPointerException` se bachata hai jo Java missing `null` ko `int` me unbox karte waqt deta hai. Chhota tareeka hai `cnt.computeIfPresent(y, (key, c) -> c == 1 ? null : c - 1)`: jab function `null` lautaye, Java key hata deta hai.

**Python: `dict`.** `cnt[x] = cnt.get(x, 0) + 1` jodta hai, aur `del cnt[y]` erase karta hai. `len(cnt)` jawab hai. (`collections.Counter` bhi chalta hai, par dhyan do ki wo count 0 hone par bhi key rakhta hai, to `del` phir bhi chahiye.)

**JavaScript: `Map`.** `cnt.set(x, (cnt.get(x) || 0) + 1)` jodta hai, `cnt.delete(y)` erase karta hai, aur `cnt.size` jawab hai. Codes zyada se zyada 10^9 hain, 2^53 se bahut neeche, to plain numbers exact keys hain.

Ye raha doosra lalchane wala galat mod, aur ye lagbhag sahi dikhta hai. Koi counts rakhta hai, nikalne wale code ka count ghataata hai, aur `cnt.size()` print karta hai, par kabhi key erase nahi karta. Example 1 par chalao. `i = 4` dekho, 4th window. Ye hai 8, 3, 8, aur map me 5 count 0 ke saath, 8 count 2 ke saath aur 3 count 1 ke saath hai. Size 3 hai, par sahi jawab 2 hai. Key 5 ek bhoot hai: uska count 0 hai, to wo window me nahi, par map me key abhi bhi hai, aur `size()` keys ginta hai, 0 se upar wale counts nahi. Saare counts sahi hain; bas aakhri sawaal galat cheez poochhta hai.

> **Note:** "Keys ki ginti" aur "0 se upar count wali keys ki ginti" tabhi same hain jab count 0 hote hi key erase karo. Ya to 0 par erase karo, ya ek alag counter `distinct` rakho jo count 1 banne par badhe aur count 0 banne par ghate. Dono sahi hain; erase karne se map chhota bhi rehta hai.

**C me hash map nahi hai.** C reference pehle har code ko ek chhoti id deta hai. Wo codes copy karta hai, copy sort karta hai, repeats hataata hai, aur phir binary search se har code ki us sorted list me position dhoondhta hai. Ab ids 0 se `m − 1` tak hain, jahan `m` alag codes ki ginti hai, aur ek plain array `cnt[id]` map ka kaam karta hai. Ye upar wale note ka counter `distinct` rakhta hai. Sort ki wajah se ye O(n log n) hai, jo phir bhi tez hai. C++ ya Java me bhi aisa kar sakte ho, par hash map zyada seedha hai.

Plan ko Example 3 par ek baar aur jaanchte hain: `k = 5`, codes `6 2 6 2 6`. Kuch bhi kabhi nahi nikalta, kyunki `i` kabhi 5 tak nahi pahunchta. `i = 4` par window bhar jaati hai aur map {6: 3, 2: 2} hai. Uska size 2 hai, aur hum 1 number print karte hain: 2. Sahi.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya loop naya code purane ko hataane se **pehle** jodta hai? (Koi bhi order chalta hai, bas print karte waqt window me sahi `k` codes hon.)
- Kya nikalne wala code `a[i − k]` hai, aur kya wo sirf `i ≥ k` par nikalta hai?
- Kya hum `i = k − 1` se print shuru karte hain, taaki theek `n − k + 1` numbers hon?
- Jab count 0 ho, kya key erase hoti hai?
- C++ me kya har read `find` ya `count` se hai, kabhi `cnt[y]` se nahi?
- Kya output 1 string me bana kar ek baar print hota hai, sab 1 line me?

[[code-tabs]]

C++ aur Java code ke 3 hi hisse hain: padho, slide karo, print karo. C++ me reader poora input 1 `fread` se leta hai aur buffer se numbers nikaalta hai. `cnt.reserve(2 * k + 16)` shuru me hi kaafi buckets maang leta hai, taaki window bharte waqt map ko baar baar badhna aur rehash na karna pade. Jawab 1 `string` me jaate hain jo 1 `fwrite` se likha jaata hai. Java me `DataInputStream` bytes padhta hai aur har number digit by digit banata hai, aur `StringBuilder` 1 `print` ke liye output jamaa karta hai. `HashMap` ko bhi `reserve` wali wajah se initial capacity milti hai.

> **Note:** Hum jawab window ke order me, left se right, print karte hain, kyunki unhe usi order me nikaalte hain. Kuch print karne ke liye hum map par kabhi nahi ghoomte, to hash map apni keys kis order me rakhta hai, yahan fark nahi padta. Wo sorted nahi hai aur runs ke beech badal sakta hai, to jab order maayne rakhe, tab hash map par iterate karke kabhi print mat karo.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur map dekhte hain. Hum har us baar rukte hain jab koi code erase ho aur jab koi window poori ho.

[[visual:windows-dry-run]]

`i = 2` par 1st window bhar jaati hai: map {5: 2, 8: 1} hai, size 2. `i = 3` par code 3 aata hai aur code 5 nikalta hai. Uska count 2 se 1 hota hai, to 5 rehta hai, aur size 3 hai. `i = 4` par code 8 aata hai aur doosra 5 nikalta hai; ab 5 0 tak pahunchta hai aur erase hota hai. Map {8: 2, 3: 1} hai, size 2. `i = 5` par code 1 aata hai aur ek 8 nikalta hai, par 8 ki 1 copy bachi hai, to size 3 hai. `i = 6` par ek aur 1 aata hai aur code 3 count 0 par nikal kar erase hota hai. Map {8: 1, 1: 2} hai, size 2. Output hai 2 3 2 3 2.

**Time complexity:** average O(n). `n` steps me se har ek zyada se zyada 1 insert, 1 lookup aur 1 erase karta hai, aur hash map me har ek average O(1) hai. Padhna aur print karna O(n) hai. C version sort ki wajah se O(n log n) hai.

**Space complexity:** map ke liye O(k), kyunki usme kabhi `k` se zyada keys nahi hoti, plus codes aur output ke liye O(n).

Dilchasp observations:

- **Set jawab deta hai "kya ye yahan hai?"; counts ka map jawab deta hai "kitne yahan hain?".** Jab cheezein nikal sakti hain, to aksar counts chahiye.
- **0 par erase karne se size() imaandaar rehta hai.** Map ka size keys ki ginti hai, kaam ki keys ki nahi.
- **Sliding window `(n − k + 1) · k` kaam ko `n` updates me badal deti hai**, kyunki padosi windows `k − 1` codes share karti hain.

Humne kaise test kiya:

- Brute force, jo har window ke liye naya set banata hai, ne har chhota test jaancha.
- `n = 8 · 10^4` aur `k = 4 · 10^4` wale tests har window ka naya set pakadte hain: wahin `(n − k + 1) · k` sabse bada hai.
- Lagbhag har test me koi code hamesha ke liye window se nikalta hai, jo kabhi erase na karne wale map ko pakadta hai.
- `k = 1`, `k = n`, saare codes barabar, saare codes alag aur 1 code ki lambi runs wale tests edges cover karte hain.

Aam galtiyan:

- Har window ke liye set dobara banana.
- Counts ke map ki jagah set slide karna, jisse andar copy wala code kho jaata hai.
- Count 0 par key erase na karna, jisse `size()` bahut bada aata hai.
- C++ me `cnt[y]` se padhna, jo key insert kar deta hai.
- Loop ki shuruaat 1 se galat hone par `n − k` ya `n − k + 2` numbers print karna.

Is chapter ke related problems: `duplicate-within-k` (ek window jisme poochhte ho ki koi code repeat hota hai kya) aur `longest-distinct-streak` (ek window jo badhti aur ghatti hai taaki koi code repeat na ho).

Interview follow-ups:

- **Agar hume saari windows me sirf sabse bada jawab chahiye?** Wahi loop chalao aur har value print karne ki jagah `cnt.size()` ka maximum rakho.
- **Agar window ke saare codes alag hone chahiye, aur jaanna hai kitni windows aisi hain?** Window ke saare `k` codes tabhi alag hain jab map ka size `k` ke barabar ho. Aisi windows gino.
- **Agar codes chhote hote, maan lo zyada se zyada 10^5?** Tab counts ka plain array chalta hai aur hash map se tez hai. C reference jaisa `distinct` counter rakho.
- **Agar hume har window me theek ek baar aane wale codes ki ginti chahiye?** Ek counter `ones` rakho. Jab count 0 se 1 ho, 1 jodo; 1 se 2 ho, 1 ghatao; 2 se 1 ho, 1 jodo; 1 se 0 ho, 1 ghatao.
- **Agar codes 1-1 karke aayein, aur poori list memory me kabhi na aaye?** Map ke saath aakhri `k` codes ek queue (`k` slots ki ring) me rakho. Code aane par use push karo aur, agar queue me `k` se zyada hon, sabse purana pop karke uska count ghatao.

**Revision card:** `k` ki window ko counts ke hash map ke saath slide karo: `i` wala code jodo, `i − k` wala code hatao aur count 0 par erase karo, phir map ka size print karo; average O(n). Har window ke liye set dobara mat banao, plain set slide mat karo, count 0 wali bhoot keys mat rakho.

**Jab window 1 step chale, to sirf nikalne wale aur aane wale code ko update karo, aur sirf wahi keys rakho jo sach me wahan hain.**
