## Samasya

**Code `s` ke theek `k` digits kaato, baaki ko hilaye bina, taaki bache digits sabse chhota number banayein. Use bina leading zeros ke print karo, aur kuch na bache to `0`. Ye kaam rakhe hue digits ke stack se ek pass me karo.**

```text
Input       Output
2           217
52817 2     20
3020 1
```

`52817` se hum `5` aur `8` kaatte hain: `217`. `3020` se hum `3` kaatte hain: bache digits `020` hain, jo number `20` hai.

## Samasya samjho

Seedhe code par mat koodo. Ye samasya numbers ki lagti hai, par asal me ye **order me rakhe digits** ki hai. Hum kuch jodte ya guna nahi karte. Hum bas tay karte hain ki kaun se digits rahenge. Aur is faisle me ek mazboot rule chhupa hai: aage ka ek digit apne baad ke saare digits milakar se zyada maayne rakhta hai.

> **Note:** Interview me "digits hatao" wali samasya ke baare me teen sawaal poochho: "theek `k`, ya zyada se zyada `k`?", "kya main order badal sakta hoon?", aur "leading zeros aur khaali result ka kya?". Yahan theek `k` hai, order nahi badalta, leading zeros hat jaate hain, aur khaali result `0` hai.

Statement ko uske **key parts** me todte hain:

- Hum **theek `k`** digits kaatte hain. Kam nahi.
- Baaki digits **apna order rakhte hain**. Hum ek subsequence chunte hain; sort nahi karte.
- Bache digits ek **number** ki tarah padhe jaate hain, to leading zeros nahi ginte.
- Hume aisa **sabse chhota** number chahiye.
- Agar kuch na bache, ya sirf zeros bachen, to hum **`0`** print karte hain.
- Kai coupons hain, aur unki lambaiyan milakar zyada se zyada `2 · 10^5` hain.

Koi bhi logic likhne se pehle, function ka shape likh lete hain jise hum bharenge:

```cpp
string smallestAfterStrike(const string& s, int k) {
    // a stack of kept digits
    // for each digit: strike bigger kept digits before it while strikes are left
    // strikes still left at the end: take them from the tail
    // drop leading zeros; empty means "0"
}
```

Abhi har line nahi pata. Par itna pata hai ki ye digits ek baar padhta hai, ek string lautata hai, aur jawab `2 · 10^5` digits tak lamba ho sakta hai, kisi bhi integer type ke liye bahut lamba.

### Input ke baare me sawaal

- Kya `k` `0` ho sakta hai? **Haan.** Tab jawab khud `s` hai.
- Kya `k` `s` ki lambai ke barabar ho sakta hai? **Haan.** Tab kuch nahi bachta: `0`.
- Kya `s` me zeros ho sakte hain? **Haan**, bilkul shuruaat ko chhodkar kahin bhi (jab tak `s` sirf `0` na ho).
- `s` kitna lamba ho sakta hai? **`2 · 10^5` digits tak.** To jawab string hi rehna chahiye.

### Jawab ke baare me sawaal

- Kitne digits bachte hain? **Hamesha `n - k`**, jahan `n` `s` ki lambai hai.
- Kya jawab me leading zeros ho sakte hain? **Nahi.** Print karte waqt hum unhe hata dete hain.
- Kya do alag chunaav ek hi number de sakte hain? **Haan.** `1223` me `k = 1` ke saath koi bhi `2` kaatne se `123` milta hai. Hum number print karte hain, to farak nahi padta kaunsa.

### Do candidates ki tulna

Har chunaav **utne hi digits** chhodta hai, `n - k`. Isse tulna aasaan ho jaati hai. Ek hi lambai ki do digit strings dictionary ke shabdon ki tarah compare hoti hain: pehli jagah dekho jahan wo alag hain, aur wahan chhota digit jeetta hai. Ye leading zeros ke saath bhi sach hai. `0200` aur `0310` dono 4 digits ke hain; doosri jagah par `2 < 3`, to `0200` chhota hai, aur sach me `200 < 310`.

> **Note:** Kyunki saare candidates ki lambai ek hai, "sabse chhota number" wahi hai jo "digit-dar-digit sabse chhoti string". To hum values bhool kar sirf ye soch sakte hain ki left se har digit jitna ho sake chhota kaise banayein.

### Sort kyun nahi?

Agar hum digits ka order badal sakte, to unhe sort karke kaam khatam: sabse chhote digits pehle. Par order fixed hai. Right me door ka chhota digit khud aage nahi kood sakta. Wo left tabhi khisakta hai jab uske aage ka **har** digit kaata jaaye. To har kaat ek sauda hai: hum ek kaat dete hain, aur kate hue digit ke peeche ke saare digits ek jagah aage aa jaate hain. Achhi kaat wo hai jisme ek chhota digit zyada zaroori jagah par aata hai. Poora khel yahi hai, aur isiliye hum baar-baar ek digit aur uske theek baad wale digit ko dekhenge.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
s = 52817, k = 2   ->   217
```

**Kyun ye example?** Kaat na shuruaat me hai na aakhir me. Hum `5` kaatte hain, kyunki uske baad ka `2` chhota hai, aur `8` kaatte hain, kyunki uske baad ka `1` chhota hai. Digits `2`, `1`, `7` rakhe jaate hain. Dhyan do ki result `217` khud neeche jaata hai (`2` phir `1`): kaat khatam hone ke baad jo aata hai wo rakhte hain.

```text
s = 12345, k = 2   ->   123
```

**Kyun ye example?** Digits kabhi neeche nahi jaate, to kisi digit ke theek baad chhota digit nahi hai. Har kaat **aakhir** se aani chahiye: aakhri digits sabse bade hain. Jo tareeka sirf "chhote digit se pehle wala digit" kaatta hai, wo yahan kuch nahi kaatta, aur galat `12345` print karta hai.

```text
s = 3020, k = 1    ->   20
```

**Kyun ye example?** `3` kaatne se `0` aage aa jaata hai. Bache digits `020` hain, aur number `20` hai. Yahin leading zeros aate hain, aur jo program string ko jaisi hai waise print kare wo `020` kahega.

Aur do chhote: `999` me `k = 3` ke saath kuch nahi bachta, to `0`. Aur `100` me `k = 1` `1` kaatta hai aur `00` chhodta hai, jo bhi `0` hai.

Kuch observations:

- **Pehla** rakha digit sabse zyada maayne rakhta hai. Chhota pehla digit jeetta hai, baad me kuch bhi aaye.
- Agar ek digit **apne theek baad wale digit se bada** hai, to use kaatne se number chhota hota hai: chhota digit ek jagah left aa jaata hai.
- Agar digits kabhi neeche nahi jaate, to sabse achhi kaat **aakhri** digit hai.
- Paas-paas ke barabar digits se farak nahi padta: kisi ko bhi kaato, string wahi milti hai.

### Brute force

Sabse sachcha brute force kaatne ke liye `k` digits ka har set aazmata hai, aur sabse chhota result rakhta hai. Ye `C(n, k)` chunaav hain, jo `n = 15` ke liye theek hai aur kisi bhi bade ke liye bekaar. Hum ise sirf chhote tests check karne ke liye use karte hain.

Observations se ek smart slow idea nikalta hai. Ek baar me **ek** digit kaato, `k` baar. Har baar shuru se scan karo aur pehla digit dhoondho jo apne theek baad wale se bada ho, aur use kaato. Agar aisa digit nahi, to aakhri digit kaato.

```python
d = list(s)
for _ in range(k):
    i = 0
    while i + 1 < len(d) and d[i] <= d[i + 1]:
        i += 1
    del d[i]
```

**Aisi ek kaat sabse achhi akeli kaat kyun hai?** Maan lo `i` pehli jagah hai jahan digits neeche jaate hain, `s[i] > s[i + 1]` (ya aakhri jagah, agar wo kabhi neeche nahi jaate). `i` kaatne ki tulna kisi doosre `j` ko kaatne se karo.

- Agar `j < i`: `i` tak digits kabhi neeche nahi jaate, to `j` kaatne se bade-ya-barabar digits `s[j + 1..i]` left khisakte hain, jabki `i` kaatne se `s[j..i - 1]` rehte hain, jo jagah-dar-jagah chhote ya barabar hain. Jagah `i` ke baad dono strings ek jaisi hain. To `i` kaatna kabhi bura nahi.
- Agar `j > i`: jagah `i` se pehle dono strings ek jaisi hain. Jagah `i` par, `i` kaatne se wahan `s[i + 1]` aata hai, jabki `j` kaatne se `s[i]` rehta hai. Kyunki `s[i + 1] < s[i]`, `i` kaatna strictly behtar hai.

Aur sabse achhi akeli kaat `k` baar karne se `k` kaat ka sabse achha result milta hai. (Neeche ka stack wala proof ye dikhata hai.) To ye slow tareeka sahi hai.

Par ye slow hai. Har kaat shuru se scan karti hai. `s = 111...1 999...9 000...0` lo jisme `10^5` ones, `5 · 10^4` nines, `5 · 10^4` zeros hain, aur `k = 5 · 10^4`. Har round saare ones aur nines ke paas se chalkar zeros se pehle ka aakhri `9` dhoondhta hai. Ye lagbhag `5 · 10^4 · 1.5 · 10^5 = 7.5 · 10^9` steps hain. Bahut zyada.

### Optimal

Slow tareeka wahi digits baar-baar scan karta hai. Dekho wo kya scan karta hai: pehli "neeche jaane" wali jagah se pehle ke digits **kabhi neeche nahi jaate**. Yahi cheez stack rakh sakta hai.

Ab tak rakhe digits ka ek stack rakho. `s` ke digits ek-ek karke padho. Har naye digit `c` ke liye:

- Jab tak kaat bachi hai, aur stack ka top `c` se **bada** hai, top ko pop karo (use kaato) aur ek kaat use karo.
- Phir `c` push karo.

Aakhir me, agar kaat abhi bhi bachi hai, to unhe stack ke **aakhir** se kaato. Phir leading zeros hatao, aur kuch na bache to `0` print karo.

```python
stack = []
for c in s:
    while k > 0 and stack and stack[-1] > c:
        stack.pop()
        k -= 1
    stack.append(c)
if k > 0:
    del stack[len(stack) - k:]
res = "".join(stack).lstrip("0")
```

**Ye slow tareeke jaisa hi kyun hai?** Kisi bhi pal "current string" stack ke baad na padhe gaye digits hai. Jab tak kaat bachi hai, stack neeche se upar kabhi neeche nahi jaata: har push saare bade digits pop karne ke baad hua. To current string me pehli jagah jahan digits neeche jaate hain wo **stack ke top par** hai, agar top agle digit `c` se bada ho. Top pop karna theek slow tareeke ki agli kaat hai, bina scan ke. Agar top bada nahi, to pehli "neeche jaane" wali jagah aur right me hai, to hum `c` push karke agla digit dekhte hain. Jab saare digits padh liye aur kaat bachi hai, to current string kabhi neeche nahi jaati, aur slow tareeka baar-baar aakhri digit kaatta: yahi tail cut hai. To stack wahi kaatein, usi order me, karta hai jo slow tareeka.

Chalo `52817` par `k = 2` ke saath haath se chalate hain.

```text
digit  what happens                             k  stack
5      push                                     2  5
2      5 > 2: strike 5                          1  (empty)
       push                                     1  2
8      2 is not > 8: push                       1  2 8
1      8 > 1: strike 8                          0  2
       k is 0: stop striking, push              0  2 1
7      k is 0: push                             0  2 1 7
end    k is 0: no tail cut                      0  2 1 7  ->  217
```

Do baatein dhyan do. Jab `1` aata hai, `8` kaatne ke baad top `2` hai, jo bhi `1` se bada hai. Hum use bhi kaatna chahte, par kaat bachi nahi. Aur isi wajah se aakhri stack `2 1 7` neeche jaata hai. Vaada "stack kabhi neeche nahi jaata" sirf **jab tak kaat bachi hai** tab tak sach hai. Ye theek hai: tail cut sirf tab hota hai jab kaat bachi ho, aur tab vaada sach hai.

Aur `3020` par `k = 1` ke saath:

```text
digit  what happens                             k  stack
3      push                                     1  3
0      3 > 0: strike 3                          0  (empty)
       push                                     0  0
2      push                                     0  0 2
0      k is 0: push                             0  0 2 0
end    drop leading zeros: 020 -> 20            0  ->  20
```

Stack ke aage wala zero asli rakha hua digit hai. Wo number ko chhota banata hai, isiliye `3` kaatna sahi tha. Hum use sirf print karte waqt hatate hain.

> **Note:** Leading zeros bachne wala bug nahi hain; wo achhi khabar hain. Aage `0` ka matlab hai number me kam digits. Algorithm ko unhe khushi se rakhna chahiye, aur print wale step ko unhe hatana chahiye.

**Aakhir me zyada samajhdaari se kyun nahi kaatte?** Jab input kaat bache hue khatam hota hai, stack kabhi neeche nahi jaata, to uske sabse bade digits aakhir me hain. Aakhir me na hone wala koi bhi digit kaatne se ek bada-ya-barabar digit left aata. To aakhri `k` digits hi sahi hain.

#### Ek galat mod: sabse bade digits kaatna

Bahut logon ka pehla idea: "number chhota karna hai, to bade digits hatao". Saare `9` kaato, phir `8`, aur aise hi, jab tak `k` kaat khatam na ho. `52817` par `k = 2` ke saath ye `8` aur `7` kaatta hai aur `521` chhodta hai. Par `5` aur `8` kaatne se `217` bachta hai, jo bahut chhota hai. `5` sabse bada digit nahi, par wo sabse zaroori jagah par khada hai. **Seekh: digit ki jagah uski value se zyada maayne rakhti hai. Hamesha poochho ki kaat ke baad aage wali jagah me kya aata hai.**

#### Ek galat mod: tail bhool jaana

Kuch solutions loop ke baad ruk jaate hain:

```python
for c in s:
    while k > 0 and stack and stack[-1] > c:
        stack.pop()
        k -= 1
    stack.append(c)
```

`12345` par `k = 2` ke saath kabhi kuch pop nahi hota, aur program `12345` print karta hai. Par hume **theek** do digits kaatne hain, aur sabse achhe do aakhri do hain. **Seekh: jab loop ek budget use karta hai, to check karo ki aakhir tak budget khatam na ho to kya hota hai.**

#### Ek galat mod: stack ko jaisa hai waise print karna

Stack wala hissa sahi hai, par result seedha print hota hai. `3020` `k = 1` ke saath `020` print karta hai, aur `999` `k = 3` ke saath khaali line. **Seekh: stack digit strings ke saath kaam karta hai; statement number maangta hai. Bilkul aakhir me badlo: leading zeros hatao, aur khaali string ko `0` banao.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `while` loop pehle `k > 0` check karta hai? Haan: budget ke bina kaat nahi.
- Kya pop ki condition "top `c` se **bada**" hai? Haan. (Barabar digits pop karna bhi theek hota; neeche dekho.)
- Kya pops ke baad har digit push karte hain? Haan.
- Kya kaat bachi ho to aakhri `k` digits kaatte hain? Haan.
- Kya leading zeros sirf print karte waqt hatate hain? Haan.
- Kya khaali result `0` print hota hai? Haan.

C++ me `string` stack ka kaam karti hai: `push_back`, `pop_back` aur `back`. Java aur C me stack ek `char` array hai jiske saath `top` index hai, aur tail cut bas `top -= k` hai. Python me characters ki list aakhir me join hoti hai; loop me `+` se jawab banana string ko baar-baar copy karta.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har kaat ek bada digit pop karti hai, har digit push hota hai, aur aage ke zeros sirf print karte waqt hatte hain.

[[visual:coupon-strike-dry-run]]

### Time complexity kya hai?

Har digit ek baar push hota hai aur zyada se zyada ek baar pop. Tail cut ek step me zyada se zyada `k` digits hatata hai, aur leading zeros hatana stack ko ek baar padhta hai. To time complexity har coupon ke liye `O(n)` hai aur kul `O(N)`, jahan `N ≤ 2 · 10^5` kul lambai hai. Upar ke anti test par ye lagbhag `2 · 10^5` pushes aur `5 · 10^4` pops hain, ek-ek kaat wale scan ke `7.5 · 10^9` steps ke muqable.

### Space complexity kya hai?

Stack zyada se zyada `n` digits rakhta hai: `O(n)`.

### Dilchasp observations

- Leading zeros hatane se **pehle** jawab me hamesha `n - k` digits hote hain. Kaat gino: kul `k` pops aur tail cuts.
- "top `>=` c" par pop karna "top `>` c" jaisa hi jawab deta hai. Do barabar padosiyon me se ek kaatne se wahi string bachti hai, to farak nahi padta kaunsa jaaye.
- Jab `k` `0` ho jaata hai, `s` ka baaki hissa jaisa hai waise copy hota hai. Saari dilchasp cheezein tab hoti hain jab kaat bachi ho.
- Agar `s` kabhi neeche nahi jaata, to jawab bas pehle `n - k` digits hain.

### Aam galtiyan

- Chhote digit se pehle wale digits ki jagah sabse bade digits kaatna.
- Jab digits kabhi neeche nahi jaate tab tail cut bhoolna.
- Leading zeros print karna, ya `0` ki jagah khaali line.
- Pehle `k > 0` check kiye bina pop karna: program `k` se zyada digits kaatta hai, aur `52817` `k = 2` ke saath `17` ban jaata hai.
- Jawab ko integer type me badalna: usme `2 · 10^5` digits ho sakte hain.
- Loop me baar-baar string jodkar jawab banana: kuch languages me `O(n^2)` copying.

### Hamare tests kin edge cases ko check karte hain

`k = 0`, `k = n`, `k = n - 1`, digits jo kabhi neeche nahi jaate (saari kaat tail se), digits jo kabhi upar nahi jaate (saari kaat aage), bahut saare zeros (kaat ke baad leading zeros), akela digit `0`, saare digits barabar, sirf `1`, `2`, `3` se bane codes, ek input me `10^4` chhote coupons, aur ek lamba code jo ek-ek kaat wale scan ka time khatam karne ke liye bana hai.

### Ek lamba haath ka run

`s = 4205123` lo `k = 3` ke saath.

```text
digit  what happens                             k  stack
4      push                                     3  4
2      4 > 2: strike 4, push                    2  2
0      2 > 0: strike 2, push                    1  0
5      push                                     1  0 5
1      5 > 1: strike 5, push                    0  0 1
2      push                                     0  0 1 2
3      push                                     0  0 1 2 3
end    no strikes left; drop the leading 0      0  ->  123
```

Teen kaat, saari aakhir se pehle use hui. Rakha hua `0` aage chala gaya, to 7-digit code 3-digit number ban gaya. Saare `C(7, 3) = 35` chunaav wala brute force bhi maanta hai: `123` sabse chhota hai.

### Slow idea itna slow kyun hai?

Slow tareeka sahi hai, aur random codes par utna slow bhi nahi: pehli "neeche jaane" wali jagah aksar shuruaat ke paas hoti hai. Anti test aise banaya gaya hai ki wo hamesha door ho. `1` ka lamba run kabhi neeche nahi jaata, aur `9` ka run bhi nahi. Sirf "neeche jaane" wali jagah aakhri `9` aur pehle `0` ke beech hai, to har round lagbhag poora code scan karta hai. Har round ek `9` kaatta hai, aur agla round phir shuru se scan karta hai. Stack `1` aur `9` ke paas se **ek baar** guzarta hai, aur phir zeros `9` ko ek-ek karke pop karte hain. Stack ka kul kaam pushes plus pops ki ginti hai, aur dono me se koi bhi code ki lambai se zyada nahi ho sakta. Ye lesson wali amortized ginti hai, aur isi wajah se jo anti test slow tareeke ko todta hai wo stack ke liye lagbhag muft hai.

> **Note:** "Sahi par slow" ideas aksar har baar shuru se scan karte hain. Jab tum dobara shuru hone wala scan dekho, to poochho ki scan ka kaunsa hissa pehle se pata tha. Yahan scan hua hissa kabhi neeche nahi jaata, aur kabhi neeche na jaane wala hissa rakhne ki sabse natural jagah stack hai.

### Khud test karo: stress test

Lambai 1 se 10 ke random codes banao jinme digits sirf `0`, `1`, `2` hon (taaki barabar digits aur zeros aam hon), random `k` `0` se `n` tak. Stack program ko saare chunaav wale brute force se milao. Upar ke teeno galat mod kuch dozen codes me fail ho jaate hain. Bade random codes timing ke liye achhe hain, par unme lagbhag kabhi wo lambe non-decreasing runs nahi hote jo slow tareeke ko pakadte hain.

### Pehla digit itna kyun tay karta hai?

Ek hi digits ki ginti ke do candidates lo, jaise `2999` aur `3000`. Pehla chhota hai jabki uske baaki digits sab bade hain. Pehli jagah ki keemat `1000` hai, aur baad ki saari jagahein milakar zyada se zyada `999`. To pehli jagah ka chhota digit baad me hone wali har cheez ko hara deta hai. Isiliye stack aage ka bada digit kaatne ko taiyaar rehta hai, chahe iska matlab peeche bade digits rakhna ho: aage wali jagah hamesha behes jeetti hai.

Ye kaam ka order bhi samjhata hai. Stack digits ko **left se** pakka karta hai. Top ke neeche stack par rehne wala digit tab tak surakshit hai jab tak kaat top par use ho sakti hai, kyunki use pop karne ka matlab hoga ek bade-ya-barabar digit ke aage wala chhota-ya-barabar digit kaatna, jo kabhi madad nahi karta.

### Har language me

- **C++**: `std::string` achha stack hai. `st.resize(st.size() - k)` tail cut hai. Pehla non-zero loop se dhoondho aur `substr` lautao.
- **Java**: ek `char[]` aur ek `int top`. `new String(st, first, top - first + 1)` jawab ek baar banata hai. Loop ke andar `String` par `+=` use mat karo.
- **Python**: ek-ek character wali strings ki list, `"".join(...)` ek baar, zeros ke liye `lstrip("0")`. `split()` se poora input padhna `2 · 10^5` digits ke liye kaafi tez hai.
- **C**: do `char` arrays, ek input ke liye aur ek stack ke liye, aur jawab ke liye `puts`. Aakhir me `'\0'` yaad rakho.
- **JavaScript**: stack ke liye array, tail cut ke liye `st.length -= k`, aur aakhir me `join("")`.

### Tests kaise bane

Generator kai shapes ke codes banata hai: random digits; digits jo kabhi neeche nahi jaate (saari kaat tail cuts); digits jo kabhi upar nahi jaate (saari kaat aage); zeros se bhare codes (kaat ke baad leading zeros); `k` `n` ya `n - 1` ke barabar; aur sirf digits `1`, `2`, `3` wale codes. Do literal tests ek-ek galat mod par nishana lagate hain: missing tail cut ke liye `12345 2`, aur leading zeros ke liye `3020 1`. Anti tests upar wale `1...9...0...` codes hain, itne bade ki ek-ek kaat wale scan ko arabon steps chahiye.

### Khud ko jaancho

Jawab dekhne se pehle inhe stack ke saath kagaz par hal karo.

- `10` `k = 1` ke saath. `0` `1` ko pop karta hai, stack `0` hai, aur jawab `0` hai. Ek kaat do-digit number ko zero bana sakti hai.
- `112` `k = 1` ke saath. Kuch kabhi neeche nahi jaata, to loop kuch nahi kaatta, aur tail cut `2` hatata hai: `11`.
- `9081` `k = 2` ke saath. `0` `9` ko pop karta hai. `8` push hota hai. `1` `8` ko pop karta hai, aur budget khatam. Stack `0 1` hai, aur jawab `1` hai.
- `2222` `k = 2` ke saath. `>` ke saath barabar digits ek doosre ko kabhi pop nahi karte, to tail cut unme se do hatata hai: `22`. `>=` ke saath loop unme se do pop karta. Jawab wahi, jaisa vaada tha.

Agar inme se kisi ne chaunkaya, to us code ke liye haath wali table phir se chalao. Har ek program ki ek line test karta hai: aage ka zero, tail cut, beech me budget khatam hona, aur tie ka rule.

### Interview follow-ups

- "Iski jagah **sabse bada** number banao." Comparison ulta karo: jab tak top `c` se **chhota** ho pop karo. Aage leading zeros tabhi aa sakte hain jab har bacha digit `0` ho.
- "Theek `m` digits rakho." Ye `k = n - m` ke saath wahi samasya hai.
- "Result `0` se shuru nahi ho sakta." Tab pehla rakha digit pehle `k + 1` digits me sabse chhota **non-zero** digit hona chahiye, aur baaki uske baad wahi stack idea hai. Aazmao.
- "**Zyada se zyada** `k` digits kaato." Jawab nahi badalta. Kisi bhi number ka aakhri digit kaatna use kabhi bada nahi karta (wo number ko 10 se bhaag dekar neeche round karna hai), to har kaat use karna jaldi rukne se kabhi bura nahi.

**Reflection ek naye idea ko purane se jodta hai: lesson me stack next greater element ka intezaar karta tha aur uske aane par pop karta tha; yahan ek chhota digit aata hai aur apne se pehle ke bade digits pop karta hai, kyunki har pop sabse achhi akeli kaat hai. Wahi "naya element jise harata hai use pop karo" loop, pops par ek budget ke saath, ek slow greedy ko ek pass bana deta hai.**
