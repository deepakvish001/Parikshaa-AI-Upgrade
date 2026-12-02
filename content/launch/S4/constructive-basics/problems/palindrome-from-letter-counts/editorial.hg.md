## Samasya

**Ek thaile me 26 letters ki ginti di hai. Koi bhi word print karo jo har letter theek ek baar use kare aur dono siron se same padha jaaye (palindrome), ya `-1` agar aisa koi word nahi ban sakta. `t` thaile hain.**

```
Input:
3
2 0 0 1 0 0 0 0 0 0 0 0 0 0 0 0 0 2 0 0 0 0 0 0 0 0
1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
2 3 4 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

Output:
ardra
-1
abccbccba
```

Thaila 1 me 2 `a`, 1 `d` aur 2 `r` hain. Word `ardra` theek ye 5 letters use karta hai aur ulta padhne par bhi same hai. `radar` bhi same kaam karta hai, aur checker use bhi accept karta hai. Thaila 2 me 1 `a` aur 1 `b` hai: sirf `ab` aur `ba` ban sakte hain, aur dono palindrome nahi, isliye jawab `-1` hai. Thaila 3 me 2 `a`, 3 `b` aur 4 `c` hain, aur `abccbccba` kai sahi jawabon me se ek hai.

Ye ek **construction** problem hai. Humse palindromes ginne ya sabse chhota dhoondhne ko nahi kaha gaya. Humse kaha gaya hai ki **ek banao**, koi bhi ek, ya ye saabit karo ki koi ban hi nahi sakta.

## Samasya samjho

Input dhyaan se padho, kyunki ye koi word nahi hai. Ye 26 numbers ki list hai. Pehla number batata hai thaile me kitne `a` letters hain, doosra kitne `b`, aur aakhri kitne `z`. Asli thaile me zyadatar 0 hote hain.

Output kaisa hona chahiye?

- **Lowercase letters ka ek word,** bina spaces ke.
- **Thaile ka har letter theek ek baar use ho.** Agar thaile me 3 `b` hain, to word me theek 3 `b` honge. Koi letter joda nahi ja sakta, aur koi chhoda nahi ja sakta.
- **Word dono siron se same padha jaaye.** Pehla letter aakhri ke barabar, doosra doosre-aakhri ke barabar, aur aise hi.
- **Ya `-1`,** jab thaile ki koi bhi arrangement dono siron se same nahi padhi ja sakti.

Solution ka dhaancha, use jaanne se pehle:

```
read 26 counts -> decide: can any palindrome exist? -> no: print -1 -> yes: build one and print it
```

> **Note:** "Koi bhi sahi jawab print karo" wali problems ko ek **checker** judge karta hai, ek chhota program jo tumhare output ko rules par jaanchta hai. Wo tumhare word ko sample ke word se match nahi karta. Agar sample `ardra` dikhata hai aur tum `radar` print karte ho, tab bhi tum sahi ho. Apne program ko kabhi sample ki exact choice copy karne ke liye mat modo.

### Input ke baare me sawaal

- Kitne thaile? **1 se 10^4 tak.**
- Ek thaile me kitne letters? **Kam se kam 1, zyada se zyada 2 · 10^5.**
- Saare thailon me milakar kitne letters? **Zyada se zyada 2 · 10^5.** To 10^4 thailon ke saath bhi kul kaam chhota hai.
- Kya koi count 0 ho sakta hai? **Haan,** aur zyadatar hote hain. Jis letter ka count 0 hai wo word me aata hi nahi.

### Output ke baare me sawaal

- Kya jawab unique hai? **Nahi.** Thaila 1 me hi `ardra` aur `radar` dono hain.
- Kya `-1` kabhi sahi hai? **Haan,** jaise thaila 2 dikhata hai. Aur ye **sirf** tab sahi hai jab koi palindrome maujood na ho: jis thaile ka palindrome ban sakta hai uske liye `-1` print karna wrong answer hai.
- Har output line kitni lambi hai? **Theek thaile ke size jitni,** ya `-1` ke liye 2 characters.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Construction problems ki aadat: **chhote cases haath se solve karo, aur aisa rule dhoondho jo bataye ki kaun se fail hote hain.**

**Example 1:** counts `a = 2, d = 1, r = 2` → `ardra`.

**Kyun ye example?** Ye ek asli word game hai: thaile me `radar` ke letters hain. Isme 1 letter ki ginti odd hai, `d`, aur wahi letter beech me jaata hai. Ye bhi dikhata hai ki hamara output famous word hona zaroori nahi.

**Example 2:** counts `a = 1, b = 1` → `-1`.

**Kyun ye example?** Ye sabse chhota thaila hai jo fail hota hai. Sirf 2 arrangements hain, to hum sab check karke pakka ho sakte hain. Jo rule failure samjhaaye, use pehle yahi case samjhaana hoga.

**Example 3:** counts `m = 3, o = 2` → `momom`.

**Kyun ye example?** Odd letter ki **3** copies hain, 1 nahi. Use har side ko 1 copy deni hai aur 1 beech ke liye rakhni hai. Jo program saari 3 beech me rakhe, ya beech wali copy bhool jaaye, wo yahan fail hota hai.

Example 1 par index 0 se shuru karte hain aur cells ke baare me sochte hain. Word me 5 cells hain, 0 se 4 tak. Palindrome ko chahiye cell 0 = cell 4 aur cell 1 = cell 3. Cell 2 khud apna mirror hai. To 5 cells 2 **mirror pairs** aur 1 akele beech wale cell me bant jaate hain:

```
cell:   0   1   2   3   4
pair:   A   B   *   B   A
```

Har mirror pair me same letter ki 2 copies aati hain. Beech me 1 letter aata hai. Hamare paas 2 `a`, 2 `r` aur 1 `d` hain: `a` wala pair A par, `r` wala pair B par, aur `d` beech me. Isse `a r d r a` banta hai. A aur B ki jagah badlo to `radar` milta hai.

Ab Example 2 isi picture ke saath. Word me 2 cells hain, 0 aur 1, aur ye 1 mirror pair banate hain. Us pair ko 2 barabar letters chahiye. Hamare paas 1 `a` aur 1 `b` hai. Koi raasta nahi. Isiliye ye fail hota hai.

### Brute force

Pehla idea jo sabko aata hai: letters ki har arrangement aazmao, aur pehli jo ulta padhne par same ho use print karo.

```
for every different order w of the bag's letters:
    if w == reverse(w): print w, stop
print -1
```

Ye definition se sahi hai: ye har mumkin word dekhta hai, to agar palindrome maujood hai to ye ek dhoondh lega, aur agar koi nahi mila to koi hai hi nahi. Yahi hamara `brute.py` hai, aur ye chhote tests check karta hai.

Ye kitna slow hai? `L` alag letters ke thaile ke `L!` orders hote hain. `L = 10` par ye 3628800 hai, Python me pehle se slow. `L = 20` par lagbhag 2.4 · 10^18. Hamare thailon me 2 · 10^5 tak letters hain. Repeat letters ke saath bhi alag orders ki ginti phat jaati hai. Brute force lagbhag 8 letters ke thailon ke liye ek checking tool hai, isse zyada kuch nahi.

Brute force ye bhi nahi sikhata ki jawab **kab** `-1` hai. Wo bas tab tak chalta hai jab tak haar na maan le. Asli solution ko ek rule chahiye.

### Optimal

**Invariant.** Cell wali picture phir se dekho. Length `L` ke word me cells jode banate hain: cell `i` cell `L - 1 - i` ke saath. Jab `L` even hai, har cell kisi pair me hai. Jab `L` odd hai, theek 1 cell, beech wala, ka koi partner nahi.

Ab ek letter pakdo, maan lo `b`, aur gino wo kitni baar aata hai. Mirror pair me har `b` ka beech ke us paar ek partner `b` hai. To pairs wale `b` letters 2 ke jodon me aate hain: ek **even** ginti. Sirf ek extra `b` beech wale cell me baith sakta hai. To:

- Har letter ki ginti even hai, **siwaay** shayad us 1 letter ke jo beech wale cell me hai.
- To **zyada se zyada 1 count odd ho sakta hai.**

Ye ek zaroori shart hai. Agar 2 ya zyada counts odd hain, to koi palindrome nahi ban sakta, aur hum `-1` print karte hain. Ye **parity invariant** hai: order chahe jo ho, mirror pairs even counts par majboor karte hain.

Dhyaan do ki humein "even total" aur "odd total" ke baare me alag se sochna hi nahi padta. Agar total even hai, to odd counts ki ginti bhi even hai (numbers ka jod tab hi even hota hai jab unme se even sankhya odd hon), to "zyada se zyada 1 odd" ka matlab "0 odd". Agar total odd hai, to odd counts ki ginti odd hai, to "zyada se zyada 1" ka matlab "theek 1". Ek hi rule dono ko sambhaal leta hai.

**Construction.** Kya ye shart kaafi bhi hai? Haan, aur proof ek recipe hai:

1. Har letter ki `c // 2` copies lo aur ek ke baad ek likho. Ye **left half** hai. Koi bhi order chalega; `a` se `z` tak jaana sabse aasaan hai.
2. Agar 1 letter ki ginti odd hai, to step 1 ke baad uski 1 copy bachti hai (kyunki `c = 2 · (c // 2) + 1`). Use ek baar likho. Ye **beech** hai.
3. Left half ko **ulta** likho. Ye **right half** hai.

Result valid kyun hai?

- **Ye dono siron se same padha jaata hai.** Word `left + mid + reverse(left)` hai. Poore word ko ulta karo: `reverse(reverse(left)) + mid + reverse(left)` milta hai, jo phir se `left + mid + reverse(left)` hai. Beech ki length 0 ya 1 hai, to wo khud apna reverse hai.
- **Ye har letter theek ek baar use karta hai.** Letter `x` left me `c // 2` baar aata hai, right me `c // 2` baar, aur agar `c` odd hai to beech me ek baar aur. Even `c` ke liye ye `2 · (c // 2)` hai, jo `c` ke barabar hai, aur odd `c` ke liye `2 · (c // 2) + 1`, jo bhi `c` ke barabar hai.

To rule bilkul sateek hai: **palindrome tab aur sirf tab banta hai jab zyada se zyada 1 count odd ho**, aur jab banta hai, recipe ek bana deti hai.

Example 3 ko recipe ke saath chalao. Counts `m = 3, o = 2`. Odd counts: sirf `m`. Left half: `m` deta hai `3 // 2 = 1` copy, `o` deta hai `2 // 2 = 1` copy, to `left = "mo"`. Beech: `m`. Right: `"om"`. Word `momom` hai. Letters gino: `m`, `m`, `m` aur `o`, `o`. Sahi. Aur `momom` ulta bhi `momom` hai.

Ab lalchaane wale galat mod. Har ek asli bug hai jo humne learners ke code me dekha hai.

Pehla galat mod ye maanna hai ki **saare** counts even hone chahiye. Ye sahi lagta hai kyunki "palindrome pairs se banta hai". **Par isse galat jawab aata hai!** `a = 2, b = 1` par ye `-1` print karta hai, jabki `aba` bilkul theek palindrome hai. Seekh: odd-length word me 1 cell bina partner ka hota hai. Rule likhne se pehle hamesha even aur odd dono lengths ke cells banakar dekho.

Doosra galat mod step 3 me hai: left half ko ulta karne ki jagah **dobara** likhna. Example 1 ke liye `left = "ar"`, to program `ar` + `d` + `ar` = `ardar` print karta hai. Ulta padho: `radra`. Same nahi. Letter counts sahi hain, isliye output par jaldi nazar daalo to theek lagta hai, par mirror toot gaya hai. Ye sirf kismat se chalta hai jab left half ek hi letter ka ho, jaise `aa`. Seekh: mirror image **reverse** hoti hai, aur half me kam se kam 2 alag letters ke saath test karo.

Teesra galat mod beech wali copy kho dena hai. Jo program har side `c // 2` copies likhe, aur beech me kuch nahi, wo Example 1 ke liye `arra` print karta hai. `d` gaayab ho gaya. Example 3 par ye `moom` print karta hai, teesra `m` kho deta hai. Ulta bug odd letter ki **saari** `c` copies beech me likhta hai **aur** har side `c // 2` bhi, jisse extra letters jud jaate hain. Seekh: apne output me har letter ko input se milaakar gino. Checker yahi karta hai, to ye check apne dimaag me bhi likho.

Chautha galat mod ye sochna hai ki 2 odd letters beech ko "baant" sakte hain: 1 centre ke theek baayein, 1 theek daayein. Par tab wo 2 cells ek doosre ke mirror hain aur unme same letter hona chahiye. Example 2 par aisa program `a` print karta hai (ya koi word jisme `b` gaayab hai). Rule "zyada se zyada 1" hai, "zyada se zyada 2" nahi.

> **Note:** Kisi construction par bharosa karne se pehle use aise thaile par chalao jahan `-1` aana chahiye, aur aise thaile par jisme ek odd count 3 ya zyada ho. Is problem ke zyadatar bugs theek inhi 2 jagahon par rehte hain.

**C++: odd letters gino, phir left + mid + ulta left.**

```cpp
int odds = 0, oddLetter = -1;
for (int i = 0; i < 26; i++)
    if (c[i] % 2 == 1) { odds++; oddLetter = i; }
if (odds > 1) { out += "-1\n"; continue; }
string left;
for (int i = 0; i < 26; i++) left.append(c[i] / 2, char('a' + i));
string right(left.rbegin(), left.rend());
string mid = oddLetter >= 0 ? string(1, char('a' + oddLetter)) : string();
out += left + mid + right + "\n";
```

`left.append(k, ch)` ek hi call me `ch` ki `k` copies jodta hai. Reverse ulte iterators `rbegin()` aur `rend()` se banta hai.

**Java: wahi, StringBuilder ke saath.**

```java
int odds = 0, oddLetter = -1;
for (int i = 0; i < 26; i++)
    if (c[i] % 2 == 1) { odds++; oddLetter = i; }
if (odds > 1) { out.append("-1\n"); continue; }
StringBuilder left = new StringBuilder();
for (int i = 0; i < 26; i++)
    for (int j = 0; j < c[i] / 2; j++) left.append((char) ('a' + i));
String right = new StringBuilder(left).reverse().toString();
String mid = oddLetter >= 0 ? String.valueOf((char) ('a' + oddLetter)) : "";
out.append(left).append(mid).append(right).append('\n');
```

Dhyaan do ki `new StringBuilder(left).reverse()` ek **copy** banata hai aur copy ko ulta karta hai. Seedha `left.reverse()` call karne se `left` khud ulta ho jaata, aur phir uske baad `left` jodne se ulta half do baar print hota. Chhota jaal, par asli.

## Code likho

Idea chhota hai, to code bhi chhota hai. Pehle sanity checks:

- Kya hum saare 26 letters par odd counts gin rahe hain, aur `-1` sirf 2 ya zyada hone par print kar rahe hain?
- Kya left half ko **har** letter ki `c // 2` copies mil rahi hain, odd wale ki bhi?
- Kya odd letter beech me theek ek baar likha gaya hai?
- Kya right half left ka **reverse** hai, copy nahi?
- Kya hum har thaile ki theek 1 line print kar rahe hain, order me?
- Kya hum output ek buffer me jama kar rahe hain, kyunki 10^4 lines aur 2 · 10^5 letters ho sakte hain?

[[code-tabs]]

Saare 5 programs 26 counts padhte hain, odd wale ginte hain, aur `-1` ya `left + mid + reverse(left)` print karte hain. Output ek string ya buffer me banta hai aur aakhir me likha jaata hai. Python version left half ko `"r" * 1` jaisi strings se banata hai, aur reverse ke liye `left[::-1]` use karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 ke saare 3 thailon par chalaate hain aur halves ko badhte dekhte hain.

[[visual:mirror-board-dry-run]]

Thaila 1 left half me `a`, phir `r` jodta hai aur `d` ko beech me rakhta hai: `ardra`. Thaila 2 me 2 odd counts milte hain aur turant `-1` print hota hai. Thaila 3 `a`, `b` aur `cc` jodta hai, phir bacha hua `b` beech me rakhta hai: `abccbccba`.

**Time complexity:** har thaile ke liye O(26 + L), jahan `L` us thaile ke letters ki ginti hai. Hum 26 counts dekhte hain aur `L` characters likhte hain. Saare thailon par ye O(26 · t + total letters) hai, zyada se zyada lagbhag 2.6 · 10^5 + 2 · 10^5 kadam.

**Space complexity:** jo word banate hain uske liye O(L).

**Checker kaise likhoge?** Ye har "koi bhi jawab print karo" problem me zaroori hai, kyunki apni construction test karne ke liye tumhe iski zaroorat padti hai. Har thaile ke liye:

1. 26 counts se khud tay karo ki palindrome maujood hai ya nahi: zyada se zyada 1 odd count. Contestant ke `-1` par bharosa mat karo.
2. Agar output `-1` hai, to sirf tab accept karo jab koi maujood na ho. Agar koi maujood nahi, to sirf `-1` accept karo.
3. Warna check karo ki token me sirf `a` se `z` tak letters hain, uski length thaile ke total ke barabar hai, har letter theek `c` baar aata hai, aur word apne reverse ke barabar hai.
4. Aakhir me extra output reject karo.

Hamara `checker.py` theek yahi karta hai. Chhote thailon par saare orders aazmane wala brute force ek doosri, alag jaanch hai: wo shayad alag palindrome print kare, aur checker dono accept karta hai.

Dilchasp observations:

- **Mirror pairs parity par majboor karte hain.** Pair ka har letter 2 ke jodon me aata hai, to counts even hain siwaay beech wale ke.
- **"Zyada se zyada 1 odd count" zaroori bhi hai aur kaafi bhi.** Invariant `-1` ka rule deta hai; recipe saabit karti hai ki baaki har thaila chalta hai.
- **Left half ke andar ka order azaad hai.** Isi azaadi ki wajah se itne saare jawab sahi hain.
- **Construction proofs ke 2 hisse hote hain:** output me property hai (wo palindrome hai), aur output input ko theek use karta hai (letter counts milte hain). Dono check karo.

Humne kaise test kiya:

- Thaile jinme 2, 3, 7 ya 26 counts odd hain, jinhe sabko `-1` print karna hai, "zyada se zyada 2" wali galti pakadte hain.
- Odd total aur 1 odd letter wale thaile "saare counts even" wali soch pakadte hain.
- Thaile jinke odd letter ki 3, 5 ya 99999 copies hain, khoyi hui beech wali copy pakadte hain.
- Half me 2 ya zyada alag letters wale thaile copy kiya hua right side pakadte hain.
- 1 letter ki 200000 copies wala thaila sabse lamba output check karta hai, aur 10^4 chhote thaile har-thaile wala loop check karte hain.

Aam galtiyan:

- Koi bhi count odd ho to `-1` print karna.
- 2 odd counts allow karna.
- Left half ko ulta karne ki jagah do baar likhna.
- Beech wali copy chhod dena, ya odd letter ki saari copies beech me likhna.
- StringBuilder ko usi jagah ulta karke phir do baar use karna.
- Output ko aankh se sample se milaana aur ek sahi jawab ko "theek" kar dena.

Is chapter ki related problems: `zero-sum-distinct-values` (ek aur "koi bhi sahi list, ya -1" construction, ek alag invariant se chalti hai), `array-with-mex-k` (diye hue missing number wala array banao), aur `coprime-seat-pairs` (phir se pairs, is baar seat numbers ki parity se).

Interview follow-ups:

- **Agar dictionary order me sabse chhota palindrome print karna ho?** Hamari recipe pehle se yahi karti hai: left half `a` se `z` tak jaata hai, jo sabse chhota mumkin left half hai, aur left half hi order tay karta hai.
- **Agar letters hata sakte ho, aur sabse lamba palindrome chahiye?** Saare pairs use karo, har letter ki `2 · (c // 2)` copies, aur agar koi count odd hai to 1 beech wala letter jodo.
- **Agar counts ki jagah ek string mile?** Pehle O(n) me letters gino, phir wahi karo.
- **Agar word kisi diye hue letter se shuru nahi hona chahiye?** Left half ka order aisa chuno ki wo letter pehla na ho; ye sirf tab fail hota hai jab har pair wahi letter ho.
- **Kitne alag palindromes bana sakte ho?** Left half arrange karo: `(c_a // 2, c_b // 2, ...)` ka multinomial count, kyunki right half aur beech phir tay ho jaate hain.

**Revision card:** zyada se zyada 1 odd count, warna `-1`; left = har letter ki `c // 2` copies; mid = odd letter ek baar; right = left ka reverse; counts aur reverse check karo.

**Jab output koi bhi valid cheez ho sakta hai, wo invariant dhoondho jo har valid output ko maanna padta hai, phir ek recipe dikhao jo use hamesha poora kare: invariant tumhe `-1` deta hai, recipe tumhe jawab.**
