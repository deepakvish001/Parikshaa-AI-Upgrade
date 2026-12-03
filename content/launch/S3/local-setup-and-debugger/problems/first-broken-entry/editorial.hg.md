## Samasya

**Ek day book me `n` entries hain jo accounts kholti hain, paisa deposit karti hain, withdraw karti hain aur transfer karti hain. Rule todne wali har entry ko skip karo, pehli aisi entry batao, aur har open account ka final balance print karo.**

```text
Input:
8
O 7
O 3
D 7 500
T 7 3 200
W 3 250
T 3 3 100
D 9 50
W 7 300

Output:
BROKEN 5
2
3 200
7 0
```

Ye output kyun? Accounts 7 aur 3 khulte hain. Account 7 ko 500 milte hain aur wo 200 account 3 ko bhejta hai, to account 7 ke paas 300 aur account 3 ke paas 200 hain. Entry 5 account 3 se 250 maangti hai, par uske paas sirf 200 hain, to entry 5 broken hai. Entry 6 account 3 se account 3 me paisa bhejti hai, wo bhi broken hai. Entry 7 account 9 use karti hai, jo kabhi khula hi nahi, to wo bhi broken hai. Entry 8 account 7 se poore 300 leti hai, jo allowed hai. Pehli broken entry 5 hai, aur 2 accounts 200 aur 0 par khatam hote hain.

Is problem me koi chalaak algorithm nahi hai. Balances ka ek map aur 4 dhyaan se likhe checks isse solve kar dete hain. To phir ye local setup aur debugger wale chapter me kyun hai? Kyunki aasaan dikhne wale code me ek naye tarah ke bugs hain. Iske zyadatar bugs me na koi overflow hai, na koi galat index, na koi crash. Program aakhir tak chalta hai aur ek bharose layak dikhne wala galat answer print karta hai. In bugs par compiler warnings aur sanitizers chup rehte hain. Yahan madad wala tool debugger hai: tum program ko sahi line par rok kar state dekhte ho.

Is editorial me hum 4 kaam karenge. Pehle rules ko itna samjhenge ki bina dekhe bol sakein. Phir ek slow solution banayenge jis par hum poora bharosa kar sakein. Phir fast solution banayenge aur use prove karenge. Aur aakhir me 8 lubhaane wale galat raaste dekhenge, unhe real inputs par chalayenge, aur in me se 5 ko, jo is problem ke saath aate hain, debugger, flag ya `assert` se pakdenge.

## Samasya samjho

Chalo seedhe code par nahi kudte. Yahan ek system kaam aata hai: pehle rules ko dheere se padho, phir input aur output ke baare me sawaal poochho, aur tab jaakar solution ke baare me socho. Aise karne se galtiyan kam hoti hain.

Statement ko hisson me todo. Zaroori hisse bold me hain.

- **Entries order me process hoti hain.** Koi entry broken hai ya nahi, ye us se pehle hui baaton par depend karta hai. `D 9 50` tab broken hai jab account 9 abhi tak khula nahi, aur tab theek hai jab kisi pehli entry ne use khol diya ho.
- **Broken entry kuch nahi badalti.** Wo koi account nahi kholti, aur ek bhi rupee nahi hilati. Book bas agli entry ke saath aage badh jaati hai.
- **Hum sirf pehli broken entry batate hain.** Baad ki broken entries bhi skip hoti hain, par unke numbers print nahi hote.
- **Final list sirf open accounts ki hai.** Jo number kisi broken entry me aaya par kabhi khula nahi, wo account nahi hai, aur wo output me nahi aana chahiye.
- **Entries 1 se number hoti hain.** Answer `BROKEN 5` ka matlab pehli line ke baad ki 5vi line hai, 0-based array ka 5va index nahi.

Ab 4 tarah ki entries aur unke rules, ek table me:

| Entry | Matlab | Broken kab hai |
|---|---|---|
| `O x` | account `x` ko balance 0 ke saath kholo | `x` pehle se open hai |
| `D x v` | account `x` me `v` rupees jodo | `x` open nahi hai |
| `W x v` | account `x` se `v` rupees nikalo | `x` open nahi hai, ya uska balance `v` se kam hai |
| `T x y v` | `x` se `y` ko `v` rupees bhejo | `x` ya `y` open nahi hai, ya `x = y`, ya `x` ka balance `v` se kam hai |

Aakhri row dobara padho. Transfer ke broken hone ke 4 tareeke hain. Deposit ke sirf 1. Jab tum code likhoge, har tareeke ke liye 1 condition likhoge, aur jo condition chhoot jaaye, wahi wo bug hai jis par koi tool shor nahi machata.

Jo function humein likhna hai wo aisa dikhta hai:

```text
solve(entries) -> (first_broken_index_or_0, sorted list of (account, balance))
```

Solution abhi nahi pata. Par answer ki shakal ka andaaza hai: hum entries par ek baar chalte hain, har account ke baare me kuch yaad rakhte hain, aur aakhir me jo yaad rakha wo print karte hain.

> **Note:** Interview me code likhne se pehle sawaal poochho. "Kya ek account do baar khul sakta hai?" "Kya broken entry kuch badalti hai?" "Kya balance bilkul `v` ho to `v` ka withdrawal chal jaata hai?" Har jawab ek galat program hata deta hai. Yahan statement ye jawab pehle se deta hai, phir bhi unhe zor se bolo: isse interviewer ko dikhta hai ki tum code se pehle rules check karte ho.

### Input ke baare me sawaal

Entries ek list hain, to hum list ke usual sawaal poochhte hain, phir andar ke numbers ke baare me.

- **Kya list khaali ho sakti hai?** Nahi. `n` 1 se 10^5 tak hai, to kam se kam 1 entry hai. Par book phir bhi aise khatam ho sakti hai ki koi account open na ho: akeli entry `D 1 5` broken hai, aur output `BROKEN 1` aur `0` hai.
- **Kya entries kisi tarah sorted hain?** Nahi. Order hi kahani hai. Humein unhe bilkul waise hi process karna hai jaise di gayi hain.
- **Kya wahi entry do baar aa sakti hai?** Haan. 2 `O 7` entries lagaatar aana classic case hai: pehli account kholti hai, doosri broken hai.
- **Kitni entries?** 10^5 tak. Jo solution har entry par lagbhag 10^5 steps kare, use 10^10 steps lagenge. Wo bahut slow hai. Humein har entry par lagbhag `log n` steps chahiye.
- **Account number kitna bada ho sakta hai?** 1 se 10^9 tak. Har account number ke liye 10^9 cells ka array nahi bana sakte (`int` cells ke liye wo lagbhag 4 GB hai, 256 MB limit se bahut upar). Humein map chahiye, ya numbers ko compress karna hoga.
- **Kya account number 0 ya negative ho sakta hai?** Nahi. Wo kam se kam 1 hai.
- **Amount `v` kitna bada hai?** 1 se 10^9 tak. Wo `int` me aa jaata hai aur kabhi 0 nahi hota. To deposit hamesha balance badalta hai.
- **Balance kitna bada ho sakta hai?** Har deposit zyada se zyada 10^9 jodta hai, aur zyada se zyada 10^5 entries hain. To balance zyada se zyada 10^5 · 10^9 = 10^14 hai. Ye 2^31 − 1 = 2147483647 se bada hai, isliye **balances 64-bit hone chahiye**: C++ me `long long` aur Java me `long`.
- **Kya balance negative ho sakta hai?** Rules maanein to nahi. Withdrawal ya transfer tab hi accept hota hai jab balance kam se kam `v` ho. To balances 0 ya usse upar rehte hain. Ye aage kaam aayega, jab hum `assert` likhenge.
- **Kya letters hamesha capital `O`, `D`, `W`, `T` hain?** Haan, constraints yahi kehte hain. `o` ya `d` handle karne ki zaroorat nahi.
- **Kya `D` ya `W` me `x = y` ho sakta hai?** In entries me sirf 1 account number hota hai, to nahi. `x = y` sirf `T` me ho sakta hai.

> **Note:** Ye sawaal chhote hain, par ek alag jawab solution badal deta hai. Agar account numbers zyada se zyada 1000 hote, to array chal jaata. Agar amounts 0 ho sakte, to "0 ka deposit" bhi valid entry hota. Agar balances 2^31 paar nahi karte, to `int` safe hota. Jawab ko hamesha us code se jodo jo tum likhoge.

### Output ke baare me sawaal

- **Output kaisa dikhta hai?** Line 1 `ALL OK` ya `BROKEN i` hai. Line 2 open accounts ki sankhya `c` hai. Phir `c` lines, har ek `x b`.
- **`i` ki range kya hai?** 1 se `n`. Output me wo kabhi 0 nahi hota: jab kuch broken na ho, to hum `ALL OK` print karte hain.
- **Accounts kis order me hain?** Account number ke badhte order me, numbers ki tarah. List `3, 20, 100` sahi order me hai; text order `100, 20, 3` sahi nahi hai.
- **Kya answer unique hai?** Haan. Rules tay karte hain ki kaun si entries broken hain, pehli broken entry kaun si hai, kaun se accounts open hain aur har balance kitna hai. Tie todne ki zaroorat nahi.
- **Agar koi account open na ho?** Line 2 `0` hai aur uske baad kuch nahi aata.
- **Kya 0 balance wala account bhi account hai?** Haan. Balance 0 wala open account print hota hai, jaise sample me `7 0`.

Ab hum task ko kaafi achhe se samajh gaye hain. Humein input, output, 4 rules aur 3 khatarnaak jagah pata hain: 64-bit balances, output ka order, aur chhupa hua rule `x ≠ y`.

> **Note:** Agar baad me final output tumhein hairaan kare, to is section par wapas aao. Zyadatar galat answers aise rule se aate hain jise jaldi padha aur yaad se code kar diya.

Chalo solution dhoondhte hain.
## Hal tak pahuncho

Chalo chhoti books se shuru karte hain aur unhe haath se solve karte hain. Pehle 4 examples lenge, aur 2 aur baad me, jab galat programs milenge. Har example ke liye hum answer likhenge, phir batayenge ki humne use kyun chuna. Neeche ka har output us input par Python reference chala kar nikala gaya hai.

**Example 1:** page ke upar wala sample.

```text
8
O 7
O 3
D 7 500
T 7 3 200
W 3 250
T 3 3 100
D 9 50
W 7 300
```

Answer `BROKEN 5` hai, phir 2 accounts: `3 200` aur `7 0`.

**Kyun ye example?** Ye ek aisi book hai jo real life jaisi lagti hai: accounts khulte hain, paisa aata hai, paisa ek jagah se doosri jagah jaata hai, aur phir cheezein galat hoti hain. Isme 3 alag tarah ki 3 broken entries hain. Entry 5 zyada paisa leti hai, entry 6 usi account me transfer hai, aur entry 7 aise account ko use karti hai jo kabhi khula nahi. Inme se sirf pehli print hoti hai, aur isse dikhta hai ki pehli ke baad ki broken entries skip hoti hain par report nahi hotin. Entry 8 account 7 ka poora balance leti hai aur allowed hai. Ye na bahut chhota hai na bahut bada: 8 entries dimaag me aa jaati hain. Ye sample bhi hai, to hum apna haath ka kaam judge se mila sakte hain.

**Example 2:**

```text
7
O 5
D 5 1000000000
D 5 1000000000
D 5 1000000000
T 5 5 1
W 8 1
D 8 70
```

Answer `BROKEN 5` hai, phir 1 account: `5 3000000000`.

**Kyun ye example?** Isme 7 lines me 3 traps chhupe hain. Pehla, balance 3000000000 2147483647 se bada hai, to wo 32 bits me nahi aata. Doosra, entry 5 account 5 se account 5 me 1 rupee bhejti hai. Account 5 ke paas bahut paisa hai, isliye `x ≠ y` ke alawa har check "theek hai" kehta hai. Sirf wahi rule is entry ko broken banata hai. Teesra, entries 6 aur 7 account 8 use karti hain, jo kabhi khula nahi. Agar koi program account 8 ko sirf dekhne se bana deta hai, to entry 7 accept ho jaayegi aur output me 2nd account aa jaayega. Ye wo example hai jo careful program ko lucky program se alag karta hai.

**Example 3:**

```text
3
O 2
D 2 10
W 2 10
```

Answer `ALL OK` hai, phir 1 account: `2 0`.

**Kyun ye example?** Ye "pehli broken entry" ka no-answer case hai: kuch bhi broken nahi. Ye poora balance bhi leta hai. Rule kehta hai ki entry tab broken hai jab balance `v` se kam ho. Yahan balance 10 hai aur `v` 10 hai, to wo kam nahi hai, aur entry theek hai. Jo program `balance >= v` ki jagah `balance > v` likhta hai, wo entry 3 ko broken bol dega. Aakhir me account balance 0 par khatam hota hai, phir bhi print hota hai: khaali account bhi open account hai.

**Example 4:**

```text
9
O 20
O 3
O 100
D 20 40
T 20 100 40
O 20
T 3 20 1
W 100 41
O 1000000000
```

Answer `BROKEN 6` hai, phir 4 accounts: `3 0`, `20 0`, `100 40` aur `1000000000 0`.

**Kyun ye example?** Ye aisi cheezein dikhata hai jo pehle 3 nahi dikhate. Khule account par 2nd `O` (entry 6) broken hai. Ek transfer poora balance le leta hai (entry 5: 40 ≥ 40). Account numbers sorted order me nahi khulte, aur unme 1 se 10 digits hain: 3, 20, 100 aur 1000000000. Agar tum unhe text ki tarah sort karo, to `100` aur `1000000000` `20` aur `3` se pehle aa jaate hain, jo galat hai. Sabse bada account number, 10^9, book me hai. Entries 7 aur 8 paison ka ek hi rule todti hain, ek `T` me aur ek `W` me: balance `v` se kam hai. Sirf entry 6 alag rule todti hai. Aur aakhri entry 3 broken entries ke baad bhi theek hai.

### Ek example chun kar aage badhna

Ab se hum **Example 1** ko follow karenge. Hum ise isliye chunte hain kyunki isme answer hai (`ALL OK` nahi), isme 3 tarah ki broken entries hain, aakhri entry poora balance leti hai, aur ye itna chhota hai ki dimaag me rakha ja sake. Baaki 3 examples hamare tests hain: solution milne ke baad hum use in sab par haath se chalayenge.

### Observations (jo dikha)

Chalo examples dekhte hain aur jo notice karte hain wo likhte hain.

- **Har entry ko sirf maujooda state chahiye.** Entry 5 ka faisla karne ke liye humein ye jaanna zaroori nahi ki account 3 ko 200 rupees kaise mile. Humein bas ye pata hona chahiye ki ab uske paas 200 hain. To state chhoti ho sakti hai: kaun se accounts open hain aur har ek ke paas kitna hai.
- **"Open" aur "balance hai" ek hi baat hai.** Jo account open hai uska balance hai (shayad 0), aur jo open nahi uska koi balance nahi. To account number se balance tak ka ek map dono baatein rakhta hai: account tab open hai jab uska number map ki key ho.
- **Check state ko nahi badalna chahiye.** Entry check karne ke liye hum accounts look up karte hain. Jo look-up account bana de wo bug hai, kyunki statement kehta hai ki broken entry kuch nahi badalti.
- **Check poora hone se pehle koi change nahi hona chahiye.** Transfer me paisa hilane se pehle humein pata hona chahiye ki `x` open hai, `y` open hai, `x ≠ y` hai aur balance kaafi hai, saare 4.
- **Pehli broken entry ek hi number hai.** Hum `first = 0` se shuru karte hain, jiska matlab hai "abhi tak koi nahi". Jab koi entry broken ho aur `first` abhi bhi 0 ho, to hum `first = i` set karte hain. Phir use kabhi nahi badalte.
- **Answer kam se kam O(n) hai.** Humein saari `n` entries padhni hi hongi, kyunki broken entry bilkul aakhri bhi ho sakti hai.
- **Balance amount se bahut bada ho sakta hai.** Humne 1000000000 ke 3 amounts se 3000000000 dekha. Balances ko 64 bits chahiye.
- **Output account number se sorted hai.** To aakhir me humein accounts order me chahiye, ya to sorted structure se ya ek baar sort karke.

Dhyaan do, yahan arithmetic ya chalaak ordering ki koi trick nahi hai. Mushkil hissa har rule ko bilkul sahi likhna hai, taaki kuch bhoola na jaaye aur kuch bhi jaldi na badle.

### Complexity ke dabbe

Solve karne se pehle sochte hain ki kaun si speeds possible hain. `n` 10^5 tak ho to har tarah ke solution ka kharch ye hoga.

- **O(n^2): lagbhag 10^10 steps.** Bahut slow. Computer lagbhag 10^8 se 10^9 simple steps per second karta hai, to ye 10 se 100 second ya usse zyada hai. Ye tab milta hai jab har entry ke liye hum saari pehli entries dekhein.
- **O(n log n): lagbhag 1.7 million steps.** `log2(10^5)` lagbhag 17 hai, to 10^5 · 17 = 1.7 · 10^6. Ye tab milta hai jab har entry ek **balanced tree** (`std::map`, `TreeMap`) ya sort par constant number of operations kare.
- **O(n): lagbhag 10^5 steps.** Ye tab milta hai jab har entry **hash table** (`unordered_map`, `HashMap`, `dict`, `Map`) par average me constant number of operations kare. Phir aakhir me open accounts ko ek baar sort karna padta hai, jo `c` accounts ke liye O(c log c) jodta hai.
- **Har operation par O(log n): binary search.** Agar account numbers pehle collect karke sort kar liye jaayein, to har account ko ek position mil jaati hai, aur use dhoondhna binary search hai. Ye **coordinate compression** hai: hum 10^9 tak ke numbers ko 10^5 tak ki positions me badal dete hain.

> **Note:** Abhi ye mat tay karo ki kaun sa use karoge. Is step me bas saare options dekho. Statement aur limit batate hain ki O(n^2) bahar hai, aur baaki 3 me se koi bhi theek hai.

Chalo us slow solution se shuru karte hain jis par hum bharosa kar sakein, phir use step by step behtar banate hain.
### Brute force

Chalo Example 1 ki entry 1 se shuru karte hain aur bilkul wahi karte hain jo statement kehta hai, sabse simple memory ke saath. Sabse simple memory **accepted entries ki list** hai. Hum balances bilkul nahi rakhte. Jab kisi account ke baare me kuch jaanna ho, to hum list padhte hain.

Entry check karne ke liye humein sirf 2 sawaal chahiye:

- **Kya account `a` open hai?** Haan, agar koi accepted entry `O a` ho. (Is problem me account kabhi band nahi hota, to ek aisi entry kaafi hai.)
- **`a` ka balance kya hai?** Har accepted `D a v` ke liye `v` jodo, har accepted `W a v` ke liye `v` ghatao, har accepted `T a y v` ke liye `v` ghatao, aur har accepted `T x a v` ke liye `v` jodo.

Pseudocode me:

```text
accepted = empty list
first = 0
for i = 1..n:
    read the entry
    decide "good" with is_open and balance, using the rule table
    if good: add the entry to accepted
    else if first == 0: first = i
accounts = every a with an accepted "O a", sorted
print the verdict, the count, and (a, balance(a)) for each account
```

Chalo ise Example 1 par chalate hain. Har entry ke baad accepted list likhte hain.

- Entry 1, `O 7`: koi accepted entry 7 ko nahi kholti, to ye good hai. Accepted: `O 7`.
- Entry 2, `O 3`: good. Accepted: `O 7`, `O 3`.
- Entry 3, `D 7 500`: list me `O 7` hai, to 7 open hai. Good. Accepted me ab 3 entries hain.
- Entry 4, `T 7 3 200`: 7 aur 3 dono open hain, 7 ≠ 3. 7 ka balance 0 + 500 = 500 hai, aur 500 ≥ 200. Good. Accepted me 4 entries hain.
- Entry 5, `W 3 250`: 3 open hai. Uska balance 0 + 200 (transfer se) = 200 hai, aur 200 < 250. Broken. `first = 5`. List nahi badalti.
- Entry 6, `T 3 3 100`: dono open hain, par `x = y`. Broken. `first` 5 hi rehta hai.
- Entry 7, `D 9 50`: list me `O 9` nahi hai. Broken.
- Entry 8, `W 7 300`: 7 ka balance 500 − 200 = 300 hai, aur 300 ≥ 300. Good.

Aakhir me accepted `O` entries 7 aur 3 ki hain. Sorted: 3, 7. 3 ka balance 200 hai. 7 ka balance 500 − 200 − 300 = 0 hai. Output `BROKEN 5`, `2`, `3 200`, `7 0` hai. Sample se match karta hai.

**Ye sahi kyun hai?** Ek account ka balance bilkul wahi hai jo uski accepted entries kehti hain. Broken entry kabhi list me nahi jaati, to wo kuch nahi badalti, jaisa statement chahta hai. Har check rules ki table hai, shabd ba shabd. Is solution me kuch chalaak nahi hai, aur isi wajah se hum is par bharosa karte hain. Hum ise checker ki tarah rakhte hain: hamara Python `brute.py` yahi program hai, aur hum fast solution ko hazaaron chhoti random books par isse milate hain.

**Ye kitna fast hai?** Entry `i` check karne ke liye hum zyada se zyada `i − 1` accepted entries scan karte hain, aur transfer 3 baar scan karta hai (`is_open(x)`, `is_open(y)`, `balance(x)`). To har entry par lagbhag 1 se 3 scans hain, har ek zyada se zyada `n` ka. Saari entries par ye O(n^2) hai. `n = 10^5` ke liye ye arabon steps hain. Humne ise C++ me likha aur 10^5 entries ke generated test par chalaya: ye lagbhag 18 seconds me chala, jabki limit 1 second hai. Fast solution ne wahi test lagbhag 12 milliseconds me khatam kiya.

**Samay (time complexity): O(n^2). Jagah (space): O(n)** list ke liye.

> **Note:** Aisa slow solution jo saaf taur par sahi ho, time ki barbaadi nahi hai. Wo tumhara test oracle hai. Jab fast solution chhote input par alag answer de, to tumhein pata hota hai ki debug fast solution ko karna hai. Brute force problem samajhne ke turant baad, doosre number par likho, aur use sambhal kar rakho.

Brute force isliye slow hai kyunki wo kaam dohraata hai. Har baar wo wahi purani entries dobara jodta hai ek aise balance ke liye jo badla hi nahi. Chalo history ko dobara chalana band karte hain aur result yaad rakhte hain.

### Better

Pehla sudhaar: har open account ka **maujooda balance** rakho, taaki kisi entry ko history ki zaroorat na ho. Hum open accounts ko `(account, balance)` jodiyon ki ek simple list me rakhte hain.

- Entry check ya apply karne ke liye hum list ko shuru se scan karke account ki jodi dhoondhte hain.
- Deposit, withdrawal ya transfer jodi ke andar ka balance badalta hai. Kuch dobara nahi chalaya jaata.
- Aakhir me hum jodiyon ko account number se sort karke print karte hain.

Ye pehle se sahi hai, aur brute force se kaafi tez hai: har entry par kaam open accounts ka scan hai, saari history ka nahi. Open accounts ki sankhya `c` zyada se zyada `O` entries ki sankhya hai. To total **O(n · c)** hai, aur worst case me ye lagbhag n^2 / 4 hai: aadhi entries accounts kholti hain, aur baaki aadhi unhe dhoondhti hain. Aisi book par (50000 `O` entries, phir alag accounts par 50000 `D` entries) ye version C++ me lagbhag 1 se 1.6 seconds leta hai: sirf keys ki list scan karo to 0.9 s, pairs ke vector ke saath 1.6 s. Ye 1 second ki limit par hi hai. History-replay version usi book par lagbhag 6 seconds leta hai, aur map version lagbhag 24 milliseconds. Is problem ke tests me list version Accepted hai, kyunki unme zyada se zyada 20000 accounts hain aur har test 0.12 s se kam leta hai. To ye yahan pass hota hai, par bade book par iske paas koi margin nahi.

**Samay: O(n · c), worst case me O(n^2). Jagah: O(c).**

To "Better" zyadatar inputs ke liye asli sudhaar hai, par iska ek bura case abhi bhi hai. Bacha hua slow hissa "account ki jodi dhoondho" hai: scan karna slow hai, aur humein aisa structure chahiye jo "kya `x` yahan hai, aur uska balance kya hai?" ka jawab sab kuch dekhe bina de. Map isi kaam ke liye hota hai.

### Lubhaane wale galat raaste

Optimal solution se pehle, un programs se milte hain jo sahi dikhte hain par hain nahi. Is problem me learner jo bhi program likhta hai wo inhi me se kisi me aata hai. Hum har ek ko apne examples par chalate hain aur likhte hain ki wo kya print karta hai. Saath me sahi solution ka real output bhi dete hain.

**Galat raasta 1: pehle apply karo, baad me check.** Ek line me withdrawal likh kar phir result test karna swaabhavik lagta hai:

```cpp
bal[x] -= v;
if (bal[x] < 0) broken = true;
```

Test sahi hai: withdrawal tabhi broken hai jab balance 0 se neeche jaaye. To verdict sahi hai.

**Par ye galat answer deta hai!** Paisa account se pehle hi nikal chuka hai, aur koi use wapas nahi rakhta. Example 1 me entry 5 account 3 se 250 leti hai, jiske paas 200 the. Program "broken" kehta hai aur account 3 ko −50 par chhod deta hai. Wo print karta hai:

```text
BROKEN 5
2
3 -50
7 0
```

Pehli line sahi hai. Account line `3 -50` galat hai: wo `3 200` honi chahiye. Pehli line par ek nazar daalne se bug nahi dikhta. Transfer me ye aur bura hai, kyunki receiver ko bhi paisa mil gaya. Neeche ke Example 5 par, 5 wale account se 6 rupees ka transfer sender ko −1 par chhodta hai aur receiver ko 6 deta hai, aur program `1 5` aur `2 0` ki jagah `1 -1` aur `2 5` print karta hai. Example 4 par wo `3 -1`, `20 1` aur `100 -1` print karta hai, 4 me se 3 balances galat. **Seekh:** check change se pehle aana chahiye, kabhi baad me nahi.

Reference ke liye, **Example 5** ye hai:

```text
5
O 1
O 2
D 1 5
T 1 2 6
W 2 1
```

Sahi answer `BROKEN 4` hai, phir `1 5` aur `2 0`. Entry 4 broken hai kyunki account 1 ke paas 5 hain aur transfer 6 ka hai. Entry 5 bhi broken hai, kyunki account 2 ke paas 0 hain.

**Galat raasta 2: rule `x ≠ y` bhool jaana.** Balance check, "dono open" check aur arithmetic sab sahi dikhte hain. Jab account ke paas kaafi paisa ho, to khud se khud ka transfer balance check paas kar leta hai. Use apply karne par `v` ghatta hai aur usi account me `v` jud jaata hai, to kuch nahi badalta, aur program ko koi problem nahi dikhti.

**Par ye galat answer deta hai!** Example 2 me entry 5 `T 5 5 1` hai. Program use accept kar leta hai aur pehli broken entry entry 6 (`W 8 1`) batata hai. Wo `BROKEN 6` print karta hai aur balances sahi hain, `5 3000000000`. Sirf line 1 galat hai. Sirf final balances wala test ise nahi pakdega. **Seekh:** entry ke broken hone ka har tareeka likho, aur har ek ke liye ek condition likho. Transfer ke 4 hain.

**Galat raasta 3: check ke andar `bal[x]` (C++).** Lubhaane wala vichaar: "jo account open nahi uska balance 0 hai, to wo kam se kam 1 ke withdrawal ke liye kabhi paisa nahi de sakta. Mujhe check karne ki zaroorat nahi ki wo hai ya nahi. Main bas `bal[x] >= v` likh dunga." Us ek entry ke verdict ke liye ye sach hai. `0 >= v` har `v ≥ 1` ke liye false hai.

**Par ye galat answer deta hai!** C++ `std::map` me, missing key par `bal[x]` sirf padhta nahi. Wo key `x` ko value 0 ke saath **insert** kar deta hai, aur phir use return karta hai. To check ne account `x` bana diya. Example 2 me, entry 6 `W 8 1` balance 0 ke saath account 8 bana deti hai. Phir entry 7 `D 8 70` poochti hai "kya 8 open hai?" aur jawab ab haan hai, to deposit accept ho jaata hai. Program print karta hai:

```text
BROKEN 5
2
5 3000000000
8 70
```

Ek 2nd account hai jo nahi hona chahiye. **Seekh:** padhne se likhna nahi hona chahiye. C++ me `count` ya `find` use karo.

**Galat raasta 4: `int` balances.** Java me `HashMap<Integer, Integer>` likhna swaabhavik hai, kyunki har amount `int` me aata hai. Par balance bahut saare amounts ka jod hota hai. 1000000000 ke 3 deposits 3000000000 dete hain. 32 bits me wo number 3000000000 − 4294967296 = −1294967296 ban jaata hai.

**Par ye galat answer deta hai!** Example 2 par Java program `5 -1294967296` print karta hai. Pehli line, `BROKEN 5`, ab bhi sahi hai. Java is baare me bilkul warning nahi deta: `int` chupchaap wrap ho jaata hai. **Seekh:** jod apne har number se bada ho sakta hai. Hisson ka nahi, jod ka maximum dekho.

**Galat raasta 5: `>=` ki jagah `>`.** Rule kehta hai ki withdrawal tab broken hai jab balance `v` se **kam** ho. Check ko "balance `v` se zyada hai" likhne par tie, yaani "bilkul `v`", broken ho jaata hai.

**Par ye galat answer deta hai!** Example 3 (`O 2`, `D 2 10`, `W 2 10`) par program print karta hai:

```text
BROKEN 3
1
2 10
```

Sahi answer `ALL OK` aur `2 0` hai. Dono lines galat hain. **Seekh:** ties statement me kisi wajah se hote hain ("bilkul poora balance lena allowed hai"). Unhe test karo.

**Galat raasta 6: khule account par `O` use reset kar deta hai.** Agar koi program `O x` ko bina ye check kiye apply kare ki `x` abhi open nahi hai, to doosra `O` balance ko wapas 0 kar deta hai. **Example 6** dekho:

```text
5
O 4
D 4 9
O 4
D 4 1
W 4 10
```

Sahi answer `BROKEN 3` hai, phir `4 0`: entry 3 broken hai aur kuch nahi badalti, balance 9, 10 jaata hai aur withdrawal ke baad 0 ho jaata hai. Galat program entry 3 ko accept karta hai aur balance ko 0 kar deta hai. Phir wo 1 jodta hai, aur 10 ka withdrawal broken ho jaata hai. Wo print karta hai:

```text
BROKEN 5
1
4 1
```

**Par ye galat answer deta hai!** Broken entry 3 ki jagah 5 batayi gayi hai, aur balance 0 ki jagah 1 hai. **Seekh:** "open" ka bhi rule hai. Jo rule nuksaan-rahit lagta hai (ye to bas ek open hai), use bhi apne check ki zaroorat hai.

**Galat raasta 7: accounts ko text ki tarah sort karna (JavaScript).** JavaScript me bina function ke `[...keys].sort()` keys ko text ki tarah compare karta hai. Example 4 par program 4 accounts ko `100`, `1000000000`, `20`, `3` ke order me print karta hai.

**Par ye galat answer deta hai!** Balances sahi hain, par order galat hai, aur judge poora output compare karta hai. **Seekh:** JavaScript me `sort` ko `(a, b) => a - b` do.

**Galat raasta 8: history dobara chalana.** Ye hamara brute force hai. Ye sahi hai, par ise TLE milta hai.

Ek pattern dikhta hai. Galat raaste 1, 2, 3, 5, 6 aur 7 sab sahi dikhne wala code hain jo bina kisi warning ke galat answer print karte hain. Sirf galat raasta 4 sanitizer jaise tool se pakda ja sakta hai (C++ me `int` ke saath UBSan signed overflow pakad leta), aur galat raasta 8 ko ghadi pakadti hai. Baaki ke liye sirf tumhari apni aankhein, ek achha test aur ek debugger madad karte hain. Wo hum solution likhne ke baad karenge.

### Optimal

Ab observations se fast solution banate hain.

Hum ek map `bal` rakhte hain jo account number se balance tak jaata hai.

- `x` tabhi open hai jab `x` `bal` ki key ho.
- Open account `x` ka balance `bal[x]` hai.

Har entry ke liye hum 2 alag steps karte hain.

**Step 1: check.** Sirf map padho. Kabhi insert mat karo.

- `O x`: theek hai jab `x` key nahi hai.
- `D x v`: theek hai jab `x` key hai.
- `W x v`: theek hai jab `x` key hai aur `bal[x] ≥ v`.
- `T x y v`: theek hai jab `x` aur `y` keys hain, `x ≠ y` hai aur `bal[x] ≥ v`.

**Step 2: apply,** sirf tab jab step 1 ne theek kaha ho.

- `O x`: `bal[x] = 0` set karo.
- `D x v`: `bal[x] += v`.
- `W x v`: `bal[x] -= v`.
- `T x y v`: `bal[x] -= v` aur `bal[y] += v`.

Agar step 1 ne broken kaha aur `first` abhi bhi 0 hai, to `first = i` set karo. Aakhir me `ALL OK` ya `BROKEN first` print karo, phir map ka size, phir har key aur value key ke badhte order me.

Pseudocode:

```text
bal = empty map; first = 0
for i = 1..n:
    read op, x, (y), (v)
    if allowed(op, x, y, v):      // reads only
        apply(op, x, y, v)        // writes only
    else if first == 0:
        first = i
print "ALL OK" if first == 0 else "BROKEN first"
print size of bal
for each (x, b) of bal in increasing x: print x, b
```

Chalo ise test ki tarah saare 4 main examples par chalate hain.

**Example 1.** `bal` khaali se shuru hota hai.

- Entry 1, `O 7`: 7 key nahi hai, theek hai. `bal = {7: 0}`.
- Entry 2, `O 3`: theek hai. `bal = {3: 0, 7: 0}`.
- Entry 3, `D 7 500`: 7 key hai, theek hai. `bal = {3: 0, 7: 500}`.
- Entry 4, `T 7 3 200`: dono keys hain, 7 ≠ 3, 500 ≥ 200, theek hai. `bal = {3: 200, 7: 300}`.
- Entry 5, `W 3 250`: 3 key hai, par 200 < 250. Broken, to `first = 5`. Map nahi badalta.
- Entry 6, `T 3 3 100`: `x = y`. Broken. `first` 5 hi rehta hai.
- Entry 7, `D 9 50`: 9 key nahi hai. Broken. Map nahi badalta, aur 9 nahi banta.
- Entry 8, `W 7 300`: 300 ≥ 300, theek hai. `bal = {3: 200, 7: 0}`.

Output: `BROKEN 5`, `2`, `3 200`, `7 0`. Sahi.

**Example 2.** 3 deposits ke baad, `bal = {5: 3000000000}`. Entry 5, `T 5 5 1`: dono keys hain aur paisa hai, par `x = y`, to wo broken hai aur `first = 5`. Entry 6, `W 8 1`: 8 key nahi hai, broken, aur map nahi badalta. Entry 7, `D 8 70`: 8 ab bhi key nahi hai, broken. Output: `BROKEN 5`, `1`, `5 3000000000`. Sahi.

**Example 3.** `bal = {2: 0}`, phir `{2: 10}`. Entry 3, `W 2 10`: 10 ≥ 10, theek hai, `bal = {2: 0}`. Koi entry broken nahi thi, to output `ALL OK`, `1`, `2 0` hai. Sahi.

**Example 4** ka trace neeche Testing / Reflection section me table ki tarah hai.

Saare 4 un answers se match karte hain jo humein reference program se mile the.

**Recap.** (1) State account se balance tak ka map hai. (2) Open ka matlab "key hai". (3) Check sirf reads se karo. (4) Change tabhi karo jab saare checks paas ho jaayein. (5) Sirf pehla broken index rakho. (6) Balances 64-bit hain. (7) Numeric order me print karo.

### Optimal solution sahi kyun hai (proof ka khaka)

Humein lamba proof nahi chahiye, par ye batana achha abhyaas hai ki solution sahi kyun hai, kyunki isi tarah ki dalil galat program ka bug dhoondhti hai. Hum ek **invariant** use karte hain: ek vaakya jo har entry ke baad sach rehta hai.

**Invariant.** Entries 1 se `i` process karne ke baad, `bal` ki keys bilkul wahi accounts hain jo book me entries 1 se `i` ke baad open hain (broken entries skip karke), aur har key ke liye `bal[key]` book me uska bilkul sahi balance hai.

**Shuruaat.** Entry 1 se pehle koi account open nahi hai, aur map khaali hai. Invariant sach hai.

**Step.** Maan lo entry `i − 1` ke baad invariant sach hai. Entry `i` dekho.

1. Check sirf map padhta hai. Invariant ke hisaab se map humein open accounts ka sahi set aur sahi balances batata hai. Check statement ki rule table hai, line by line. To check "theek hai" tabhi kehta hai jab statement kehta hai ki entry `i` broken nahi hai.
2. Agar check "broken" kehta hai, to hum map me kuch nahi badalte. Statement kehta hai ki broken entry book me kuch nahi badalti. To invariant ab bhi sach hai.
3. Agar check "theek hai" kehta hai, to hum entry apply karte hain. `O x` ke liye, `x` key nahi tha; ab hai, 0 ke saath. `D x v` ke liye, `x` ka balance `v` se badhta hai. `W x v` ke liye, wo `v` se ghatta hai, aur 0 ya usse upar rehta hai kyunki check ne `bal[x] ≥ v` kaha tha. `T x y v` ke liye, `x` aur `y` alag keys hain, to 2 updates 2 alag values ko chhoote hain: `x` `v` khota hai aur `y` `v` paata hai. Statement kehta hai ki har entry yahi karti hai. To invariant sach rehta hai.

Induction se invariant entry `n` ke baad sach hai. To final map sahi final state hai, aur use key order me print karna sahi output hai.

**Pehli broken entry.** `first` us pehle pal par set hota hai jab check "broken" kehta hai, aur dobara kabhi nahi. Check sahi hai (step 1), to `first` asli pehli broken entry hai, ya wo 0 hi rehta hai jab kuch broken na ho.

**Numbers ka size.** Har balance accepted deposits ka jod hai, minus accepted withdrawals, plus ya minus accepted transfers. Saare balances ka total sirf deposits se badhta hai (withdrawals use ghataate hain, aur transfers use barabar rakhte hain). To saare balances ka total zyada se zyada saare deposit amounts ke jod ke barabar hai, jo zyada se zyada 10^5 · 10^9 = 10^14 hai. Har akela balance total se zyada nahi hota, aur kabhi negative nahi hota. 10^14 2^63 se bahut neeche hai, jo lagbhag 9.2 · 10^18 hai, to `long long` safe hai. Ye 2^53 se bhi neeche hai, jo lagbhag 9.0 · 10^15 hai, to JavaScript ka `Number` use bilkul sahi rakhta hai.

> **Note:** Dhyaan do ki proof tumhein dikhata hai ki har galat program kahan fail hota hai. Galat raasta 1 proof ka step 2 todta hai (broken entry map badal deti hai). Galat raasta 2 check ko table se alag bana deta hai. Galat raasta 3 step 1 todta hai (check likhta hai). Galat raasta 4 numbers ke size wala paragraph todta hai. Jab bug na mile, to poochho: mere proof ka kaun sa vaakya mere code ke liye galat hai?

### Har language ki details

**C++: `bal[x]` padhna nahi hai.** `std::map` ka `operator[]` `x` ki value ka reference deta hai, aur agar `x` missing ho to pehle `x` ko value 0 ke saath insert kar deta hai. To anjaan `x` par `if (bal[x] >= v)` account `x` bana deta hai. Checks ke liye `bal.count(x)` ya `bal.find(x)` use karo, jo kabhi insert nahi karte. Hamara reference `count` aur `find` se check karta hai, aur `bal[x]` sirf apply step me use karta hai, jahan `x` open pata hai ya abhi khul raha hai. Dhyaan rahe ki `unordered_map` me bhi wahi jaal hai.

**C++ aur Java: 64-bit balances.** C++ me `map<int, long long>` aur Java me `HashMap<Integer, Long>`. Amounts bhi `long long` aur `long` me padhe jaate hain, taaki jod kabhi types mix na kare.

**Java: `get` aur `containsKey`.** `HashMap` `get` par kuch nahi banata: missing key ke liye wo `null` deta hai. Par us `null` ko `long` me unbox karne par `NullPointerException` aata hai. Isliye hum pehle `containsKey` call karte hain, jaise reference karta hai. Order me print karne ke liye sort chahiye: hum keys ko `Integer[]` me copy karke sort karte hain. `TreeMap` bhi chal jaata aur hamesha sorted rehta hai.

**Python: `[]` nahi, `in`.** `x in bal` bina kuch badle padhta hai. Missing key par `bal[x]` `KeyError` deta hai, jo kam se kam saaf awaaz me hai. `collections.defaultdict` alag hai: wo `bal[x]` par **insert** karta hai, bilkul C++ ke map jaisa. Agar use karo, to `in` se check karo.

**JavaScript: numbers ki tarah sort karo.** `Map.has` bina insert kiye padhta hai. Balances 2^53 se neeche rehte hain, to `Number` bilkul sahi hai. Par keys ko `(a, b) => a - b` se sort karna hoga.

**C: koi map nahi.** C reference pehle poori book padhta hai, saare account numbers collect karta hai, sort karta hai aur duplicates hata deta hai. Phir har number ko binary search se ek position milti hai, aur 2 simple arrays "open hai" aur balance rakhte hain. Ye coordinate compression hai, aur iska kharch bhi O(n log n) hai.

**Kaun sa map: sorted ya hashed?** Dono chalte hain. Tree map keys ko order me rakhta hai, to aakhri print ko sort nahi chahiye, aur har operation 10^5 keys ke liye lagbhag 17 steps leta hai. Hash map average me har operation par tez hai, par uska koi order nahi, to aakhir me keys ek baar sort karte hain. 10^5 entries ke liye fark kuch milliseconds ka hai. C++ me hum `std::map` chunte hain kyunki wo pehle se sorted hai. Python me `dict` plus `sorted` sabse aasan hai.

> **Note:** Koi "sabse achha" structure nahi hota. Wo chuno jo tumhari language me code ko sabse simple banaye, aur jisme jaal me girna sabse mushkil ho. C++ me iska matlab hai har entry ke liye wahi `allowed` function use karna, aur `count` ko usme ek baar rakhna.
## Code likho

Agar examples aur pseudocode ho gaye hain, to ye hissa aasan hai. Plan saaf hai, to code chhota hai: ek map, ek function jo sirf padhta hai, ek function jo sirf likhta hai, aur ek loop.

Likhne se pehle sanity checks, list me:

- Kya har rule kisi balance ke badalne se pehle check hota hai?
- Kya checks sirf map padhte hain? (C++ me `count` ya `find`, Java me `containsKey`, Python me `in`, JavaScript me `has`.)
- Kya transfer ke liye `x ≠ y` check hota hai, aur sirf transfer ke liye?
- Kya "kaafi paisa" `bal[x] >= v` likha hai, `>` nahi?
- Kya khule account par doosra `O x` broken hai?
- Kya balances aur amounts 64-bit hain?
- Kya `first` sirf ek baar badalta hai, 0 se pehle broken index par?
- Kya loop me entries 1 se number hoti hain?
- Kya accounts badhte numeric order me print hote hain, aur count line unse pehle aati hai?
- Kya output ek string me banta hai aur ek baar print hota hai?

[[code-tabs]]

Ye C++ aur Java programs poore hain, taaki hum unhe line by line dekh sakein. Ye ek hi kaam karte hain, ek hi order me.

**C++**

```cpp
#include <bits/stdc++.h>
using namespace std;

map<int, long long> bal;

bool allowed(char op, int x, int y, long long v) {
    if (op == 'O') return !bal.count(x);
    if (op == 'D') return bal.count(x) > 0;
    if (op == 'W') return bal.count(x) && bal.find(x)->second >= v;
    return bal.count(x) && bal.count(y) && x != y && bal.find(x)->second >= v;
}

void apply(char op, int x, int y, long long v) {
    if (op == 'O') bal[x] = 0;
    else if (op == 'D') bal[x] += v;
    else if (op == 'W') bal[x] -= v;
    else {
        bal[x] -= v;
        bal[y] += v;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int first = 0;
    for (int i = 1; i <= n; i++) {
        char op;
        int x, y = 0;
        long long v = 0;
        cin >> op >> x;
        if (op == 'T') cin >> y >> v;
        else if (op != 'O') cin >> v;
        if (allowed(op, x, y, v)) {
            apply(op, x, y, v);
        } else if (first == 0) {
            first = i;
        }
    }
    string out = first == 0 ? "ALL OK\n" : "BROKEN " + to_string(first) + "\n";
    out += to_string(bal.size()) + "\n";
    for (auto &[x, b] : bal) {
        out += to_string(x) + " " + to_string(b) + "\n";
    }
    cout << out;
    return 0;
}
```

**Java**

```java
import java.io.*;
import java.util.*;

public class Main {
    static HashMap<Integer, Long> bal = new HashMap<>();

    static boolean allowed(char op, int x, int y, long v) {
        if (op == 'O') return !bal.containsKey(x);
        if (op == 'D') return bal.containsKey(x);
        if (op == 'W') return bal.containsKey(x) && bal.get(x) >= v;
        return bal.containsKey(x) && bal.containsKey(y) && x != y && bal.get(x) >= v;
    }

    static void apply(char op, int x, int y, long v) {
        if (op == 'O') bal.put(x, 0L);
        else if (op == 'D') bal.put(x, bal.get(x) + v);
        else if (op == 'W') bal.put(x, bal.get(x) - v);
        else {
            bal.put(x, bal.get(x) - v);
            bal.put(y, bal.get(y) + v);
        }
    }

    static DataInputStream in;
    static byte[] buf = new byte[1 << 16];
    static int len = 0, ptr = 0;

    static int read() throws IOException {
        if (ptr == len) {
            len = in.read(buf, 0, buf.length);
            ptr = 0;
            if (len <= 0) return -1;
        }
        return buf[ptr++];
    }

    static char nextOp() throws IOException {
        int c = read();
        while (c < 'A' || c > 'Z') c = read();
        return (char) c;
    }

    static long nextLong() throws IOException {
        int c = read();
        while (c < '0' || c > '9') c = read();
        long r = 0;
        while (c >= '0' && c <= '9') {
            r = r * 10 + (c - '0');
            c = read();
        }
        return r;
    }

    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong();
        int first = 0;
        for (int i = 1; i <= n; i++) {
            char op = nextOp();
            int x = (int) nextLong(), y = 0;
            long v = 0;
            if (op == 'T') {
                y = (int) nextLong();
                v = nextLong();
            } else if (op != 'O') {
                v = nextLong();
            }
            if (allowed(op, x, y, v)) {
                apply(op, x, y, v);
            } else if (first == 0) {
                first = i;
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(first == 0 ? "ALL OK" : "BROKEN " + first).append('\n');
        out.append(bal.size()).append('\n');
        Integer[] ids = bal.keySet().toArray(new Integer[0]);
        Arrays.sort(ids);
        for (int x : ids) {
            out.append(x).append(' ').append(bal.get(x)).append('\n');
        }
        System.out.print(out);
    }
}
```

### C++ program, line by line

Upar ka listing reference hai, bina uski comment lines ke, to neeche ke line numbers is listing ke hain, tab wali file ke nahi.

- **Lines 1 aur 2** standard library include karti hain aur humein `map` aur `string` ko `std::` ke bina likhne deti hain.
- **Line 4** program ki poori state hai: `int` account number se `long long` balance tak ka map. Balance 10^14 ki bound ki wajah se 64-bit hai. Map global hai, to dono functions use dekh sakte hain.
- **Lines 6 se 11** `allowed` hain. Wo entry leta hai aur `true` return karta hai jab entry har rule maanti ho. Wo **sirf padhta hai**. Line 7: `O` tab theek hai jab `bal.count(x)` 0 ho, yaani `x` key nahi hai. Line 8: `D` tab theek hai jab `x` key ho. Line 9: `W` me `x` key honi chahiye, aur phir `bal.find(x)->second`, yaani balance, kam se kam `v` hona chahiye. `&&` jaldi ruk jaata hai: agar `count(x)` 0 hai, to `find` kabhi chalta hi nahi, aur isliye hum kisi missing key ko dereference nahi karte. Line 10 transfer hai, 4 conditions ke saath: `x` key hai, `y` key hai, `x != y` hai aur `x` ka balance kam se kam `v` hai.
- **Lines 13 se 21** `apply` hain. Wo **sirf likhta hai**, aur `allowed` ke haan kehne ke baad hi call hota hai. To yahan `bal[x]` safe hai: `D`, `W` aur `T` ke liye `x` key hai (aur `T` me `y` bhi), aur `O` ke liye hum use banana hi chahte hain. Line 14 naye account ko 0 par set karti hai. Lines 15 aur 16 jodti aur ghataati hain. Lines 18 aur 19 paisa hilaati hain: sender `v` khota hai aur receiver `v` paata hai.
- **Lines 24 aur 25** input ko fast banati hain. `sync_with_stdio(false)` C++ ko apni streams C streams ke saath sync rakhne se rokta hai, aur `cin.tie(nullptr)` use har read se pehle output flush karne se rokta hai. 10^5 lines ke saath speed ke liye iski zaroorat nahi, par is chapter ke liye ye achhi aadat hai.
- **Lines 26 se 28** `n` padhti hain aur `first = 0` set karti hain, jiska matlab hai "abhi tak koi broken entry nahi".
- **Line 29** entries par loop hai, 1 se number hoti hain, kyunki statement unhe 1 se number karta hai.
- **Lines 30 se 35** ek entry padhti hain. Letter `op` aur pehla account `x` hamesha hote hain. Line 34: sirf `T` ke paas doosra account aur amount hota hai, `cin >> y >> v`. Line 35: `O` ke alawa baaki har kind ke paas sirf amount hota hai. `O` ke paas aur kuch nahi. `y` aur `v` 0 se shuru hote hain, to wo kabhi uninitialised nahi hote.
- **Lines 36 se 40** program ka dil hain. Agar entry allowed hai, to hum use apply karte hain. Nahi to, agar `first` abhi bhi 0 hai, to ye pehli broken entry hai, aur hum `i` yaad rakhte hain. Broken entry aur kuch nahi karti.
- **Lines 42 se 47** output ko ek string me banati hain. Line 42 pehli line chunti hai. Line 43 keys ki sankhya print karti hai. Lines 44 se 46 map par chalti hain: kyunki ye `std::map` hai, keys badhte order me muft me nikalti hain. Line 47 ek baar print karti hai.

### Java program, line by line

Upar ka listing reference hai, bina uski comment lines ke, to neeche ke line numbers is listing ke hain, tab wali file ke nahi.

- **Line 5** wahi map hai, `Long` values ke saath 10^14 ki bound ki wajah se. `HashMap` ka koi order nahi, to hum aakhir me sort karte hain.
- **Lines 7 se 12** `allowed` hain, C++ ke wahi 4 rules ke saath. `containsKey` bina insert kiye padhta hai. Line 10: `bal.get(x) >= v` ek `Long` ko `long` me unbox karta hai. Ye tabhi safe hai kyunki `containsKey(x)` pehle aaya aur `true` hai: agar key missing hoti, to `get` `null` deta aur unboxing `NullPointerException` fenkta.
- **Lines 14 se 22** `apply` hain. `bal.put(x, bal.get(x) + v)` purani value padhta hai aur nayi likhta hai. Yahan bhi `get` safe hai kyunki `allowed` pehle hi keh chuka hai ki key maujood hai.
- **Lines 24 se 52** hamara apna fast input hain. `System.in` ko `read` 65536 bytes ke blocks me padhta hai, aur wo ek baar me ek byte deta hai. `nextOp` har us cheez ko skip karta hai jo capital letter nahi, aur letter return karta hai. `nextLong` har us cheez ko skip karta hai jo digit nahi, phir `long` me number ko digit by digit banata hai. Hum `Scanner` use nahi karte, kyunki 10^5 lines ke liye wo slow hai.
- **Lines 54 se 56** input kholti hain aur `n` padhti hain.
- **Lines 58 se 67** har entry padhti hain, bilkul C++ ki tarah: `T` ke paas `y` aur `v` hain, `O` ke paas aur kuch nahi, `D` aur `W` ke paas `v` hai.
- **Lines 68 se 72** wahi dil hain: allowed hai to apply, nahi to pehla broken index yaad rakho.
- **Lines 74 se 82** output banati hain. Line 75 pehli line chunti hai. Line 76 size jodti hai. Lines 77 aur 78 keys ko `Integer[]` me copy karke sort karti hain, jo `Integer` objects ko numeric value se sort karta hai. Lines 79 se 81 har account aur balance jodti hain. Line 82 ek baar print karti hai.

> **Note:** Dekho ki jo hissa sochne ka kaam karta hai wo kitna chhota hai: C++ program ki lines 36 se 40. Baaki padhna aur print karna hai. Asli kaam examples aur rules me tha, aur code bas rules hain jo ek baar likhe gaye.

## Jaancho aur seekho

Chalo program ko Example 1 par chalate hain aur map, entry number aur `first` ko dekhte hain.

[[visual:broken-entry-dry-run]]

Entry 5 pehli broken entry hai, to `first` 5 ban jaata hai aur map nahi badalta. Entry 8 account 7 ka poora balance leti hai, aur output `3 200` aur `7 0` hai.

### Doosra dry run: Example 4

Visual Example 1 dikhata hai. Yahan Example 4 table me hai, har entry ke baad map ke saath. Isme lagaatar 3 broken entries hain, aur ye ek good entry par khatam hota hai. Har row program se check ki gayi hai.

| Entry | Text (entry ka rup) | Check | `first` | Entry ke baad map |
|---|---|---|---|---|
| 1 | `O 20` | 20 open nahi hai: theek | 0 | `{20: 0}` |
| 2 | `O 3` | 3 open nahi hai: theek | 0 | `{3: 0, 20: 0}` |
| 3 | `O 100` | 100 open nahi hai: theek | 0 | `{3: 0, 20: 0, 100: 0}` |
| 4 | `D 20 40` | 20 open hai: theek | 0 | `{3: 0, 20: 40, 100: 0}` |
| 5 | `T 20 100 40` | dono open, 20 ≠ 100, 40 ≥ 40: theek | 0 | `{3: 0, 20: 0, 100: 40}` |
| 6 | `O 20` | 20 pehle se open hai: broken | 6 | badla nahi |
| 7 | `T 3 20 1` | 3 ka balance 0 hai, aur 0 < 1: broken | 6 | badla nahi |
| 8 | `W 100 41` | 100 ka balance 40 hai, aur 40 < 41: broken | 6 | badla nahi |
| 9 | `O 1000000000` | open nahi: theek | 6 | `{3: 0, 20: 0, 100: 40, 1000000000: 0}` |

Output `BROKEN 6`, `4`, aur phir `3 0`, `20 0`, `100 40`, `1000000000 0` hai. "badla nahi" wali rows dekho. Har ek me check "broken" kehta hai, aur map bilkul waisa hi hai jaisa tha. Wahi property poora solution bachata hai.

### Complexity

**Samay (time complexity): O(n log n).** Har entry constant number of map operations karti hai, transfer ke liye zyada se zyada 4 look-ups aur 2 changes. Tree map me har ek O(log n) hai. Aakhri printing map par ek baar chalti hai. Hash map ke saath loop average me O(n) hai, aur hum aakhir me `c` accounts sort karne ke liye O(c log c) jodte hain. Brute force O(n^2) hai.

**Jagah (space): O(n).** Map me har accepted `O` entry ki zyada se zyada 1 key hoti hai, to zyada se zyada `n` keys.

### Dilchasp observations

- **Pehle check, phir apply.** 2 steps ko 2 alag functions me rakho, to galat raasta 1 likhna mushkil ho jaata hai. Galat raasta 3 ko to impossible banaya ja sakta hai: `bool allowed(const map<int, long long>& bal, ...)` likho, aur `bal[x]` compile hi nahi hoga, kyunki `operator[]` ko `const` na hone wala map chahiye. Is bug ke liye ye debugger se bada tool hai. `allowed` naam ka function jisme koi assignment nahi, ek aisa vaada hai jo tum padh sakte ho.
- **Padhne se state nahi badalni chahiye.** C++ me `bal[x]` bhes badal kar likhna hai. Java me `get` aur Python me `in` asli reads hain. Jaano ki tumhari language ke kaun se operations read-only hain.
- **Verdict line sahi ho sakti hai jabki answer galat ho.** Galat raaste 1, 3 aur 4 sahi `BROKEN i` print karte hain aur phir bhi balances par fail hote hain. Hamesha poora output compare karo, sirf pehli line nahi.
- **Sanitizers broken memory dhoondhte hain, broken logic nahi.** Logic ke liye, program ko wahan rokko jahan rule tay hota hai aur state dekho.
- **Ledger ki state chhoti hoti hai.** Humein history ki zaroorat nahi padi. Balances ka map hi kaafi hai. Jab problem "order me" kahe, to poochho ki past ka sabse chhota summary kya hai jo future ko chahiye.

### Galat programs ko pakadna

Ab is problem ka surprise. Har galat C++ program ko is chapter ke sabse strong flags se build karo:

```bash
g++ -std=c++17 -g -O0 -Wall -Wextra -fsanitize=address,undefined main.cpp -o main
./main < in.txt
```

Humne ye galat raaste 1, 2 aur 3 ke programs ke saath kiya. Compile karte waqt koi warning nahi thi, aur chalate waqt koi message nahi. Har program ne bas apna galat answer print kiya. Ye tools ka sahi behaviour hai: koi overflow nahi, koi galat index nahi, koi freed memory nahi. Code bilkul wahi karta hai jo wo kehta hai. Bas wo galat baat kehta hai. Logic ke bugs ke liye tool debugger hai. `-g -O0` ke saath build karo, taaki debugger har variable dekhe aur koi line skip na kare.

Neeche ke sessions hamare galat programs par GDB ke saath chalaye gaye. File ka naam chhota karke `main.cpp` kiya gaya hai. Line numbers hamari files ke hain, to tumhare alag honge. Idea zaroori hai: wo line dhoondho jahan program faisla karta hai, wahan ruko, aur state print karo.

**Galat raasta 1, pehle apply phir check: broken branch par breakpoint.** Hamare galat program me line 43 wo jagah hai jahan fail hui entry ka pata chalta hai. Hum wahan sirf tab rukte hain jab entry broken ho:

```text
(gdb) break 43 if !ok
(gdb) run < e1.txt
Breakpoint 1, main () at main.cpp:43
43	        if (!ok && first == 0) first = i;
(gdb) print i
$1 = 5
(gdb) print bal
$2 = std::map with 2 elements = {[3] = -50, [7] = 300}
```

Program entry 5 par ruka, jo pehli broken entry hai. Usne abhi kuch print nahi kiya, par map pehle hi `-50` keh raha hai. Broken entry ko kuch nahi badalna tha. Humne bug output likhe jaane se pehle hi dhoondh liya. `print bal` poore `std::map` par kaam karta hai kyunki GDB standard containers dikhana jaanta hai.

**Galat raasta 3, check me `bal[x]`: check se pehle ruko aur map dekho.** Input Example 2 hai. Hum entry 6 se aage har entry se pehle rukte hain, map dekhte hain, aur check ke upar se nikal jaate hain:

```text
(gdb) break 40 if i >= 6
(gdb) run < e2.txt
Breakpoint 1, main () at main.cpp:40
40	        if (allowed(op, x, y, v)) {
(gdb) print i
$1 = 6
(gdb) print op
$2 = 87 'W'
(gdb) print bal
$3 = std::map with 1 element = {[5] = 3000000000}
(gdb) next
42	        } else if (first == 0) {
(gdb) print bal
$4 = std::map with 2 elements = {[5] = 3000000000, [8] = 0}
```

Check se pehle map me 1 element hai. Us function ke baad jo sirf **padhta** hona chahiye tha, usme 2 hain: account 8 balance 0 ke saath aa gaya. `next` line 42 par gaya, yaani `else` branch, to check ne "broken" kaha, jo sahi verdict hai. Par usne map me ek tohfa chhod diya. Jab check state badalta hai, to check hi bug hai. Dhyaan do ki `87` letter `W` ka number hai, aur GDB dono dikhata hai.

**Galat raasta 2, `x ≠ y` ka missing hona: function par conditional breakpoint.** Hum function ke andar sirf tab ruk sakte hain jab uske arguments shak wale lagein. `finish` call ke ant tak chalta hai aur dikhata hai ki usne kya return kiya:

```text
(gdb) break allowed if x == y
(gdb) run < e2.txt
Breakpoint 1, allowed (op=84 'T', x=5, y=5, v=1) at main.cpp:8
(gdb) print bal
$1 = std::map with 1 element = {[5] = 3000000000}
(gdb) finish
Run till exit from #0  allowed (op=84 'T', x=5, y=5, v=1) at main.cpp:8
Value returned is $2 = true
```

5 se 5 ka transfer allowed ho gaya. Statement kehta hai ki nahi hona chahiye. Breakpoint condition `x == y` ne wo sawaal poocha jo us rule se mel khata hai jo humein lagta hai ki missing hai, aur debugger ne ek hi stop me jawab de diya.

**Galat raasta 4, Java me `int` balances: `java -ea` aur 1 assert.** Java me sanitizer nahi hai, par har change ke baad ek `assert` batata hai ki kya hamesha sach hona chahiye. Test karte waqt hum deposit ke baad 1 line jodte hain. Deposit branch ko braces milte hain, taaki agla `else if` compile hota rahe:

```java
else if (op == 'D') {
    bal.put(x, bal.get(x) + (int) v);
    assert bal.get(x) >= 0 : "account " + x + " has balance " + bal.get(x);
}
```

Deposit kabhi balance ko negative nahi kar sakta, to ye assert kabhi fail nahi hona chahiye. Hum `java -ea Main < e2.txt` chalate hain:

```text
Exception in thread "main" java.lang.AssertionError: account 5 has balance -1294967296
	at Main.apply(Main.java:20)
	at Main.main(Main.java:74)
```

`-ea` ke bina assert skip ho jaata hai, aur program `5 -1294967296` print karta hai. `-ea` ke saath wo bilkul us line par, bilkul us account ke saath ruk jaata hai. C++ me, `int` balance aur `int` amount ke saath, `-fsanitize=undefined` wahi bug signed overflow ke naam se pakad leta, kyunki jod khud `int` me hota hai.

> **Note:** Assert state ke baare me ek rule hai jo code me likha gaya hai: "balance kabhi negative nahi hota", "broken entry map ko waisa hi chhodti hai jaisa tha". Doosra tum bhi likh sakte ho. Check se pehle map ki copy lo, aur broken entry ke baad assert karo ki map copy ke barabar hai. Wo ek assert galat raaste 1 aur 3 pakad leta hai. Galat raaste 6 ko apna assert chahiye: `apply` ke `O` branch me `bal[x] = 0` se pehle `assert(!bal.count(x));` rakho, aur wo Example 6 par doosre `O 4` par abort ho jaata hai. Ye asserts slow hain, to ye local testing ke hain, submission ke nahi. Asserts "output ajeeb lag raha hai" ko "ye line galat hai" me badal dete hain.

**Galat raasta 8, history dobara chalana: ghadi.** Generator se bada input banao, aur program ka time lo:

```bash
python3 gen.py < args.txt > big.txt
time ./main < big.txt
```

Replay program 10^5 entries ke test par limit se bahut aage nikal gaya, aur reference nahi. Debugger ki zaroorat nahi: TLE ke liye ghadi hi tool hai.

### Solved variants (badle hue rules)

Tumhare khatam karne ke baad interviewer rules badal sakta hai. Har variant ke liye hum batate hain ki kya badalta hai, aur chhoti book par badle hue program ke real run ka result dete hain.

**Variant 1: har broken entry batao, sirf pehli nahi.** Number `first` ki jagah ek list rakho, aur jab bhi entry broken ho `i` use me jod do. Checks aur changes nahi badalte. Example 1 par list `5, 6, 7` hai, aur accounts pehle jaise hi hain: `3 200` aur `7 0`. Example 4 par list `6, 7, 8` hai.

**Variant 2: broken entry book ko rok deti hai.** Pehli broken entry par loop se bahar nikal jao. Final balances wahi hain jo uske bilkul pehle the. Example 1 par book entry 5 par ruk jaati hai. Answer `BROKEN 5` hai, phir 2 accounts: `3 200` aur `7 300`. Account 7 ne entry 8 par abhi 300 nahi diye, kyunki hum entry 8 tak pahunche hi nahi. Example 4 par wo entry 6 par ruk jaati hai aur 3 accounts `3 0`, `20 0` aur `100 40` hain.

**Variant 3: accounts band ho sakte hain.** Ek nayi entry `C x` account `x` ko band karti hai. Wo broken hai agar `x` open nahi hai, ya uska balance 0 nahi hai. Agar theek hai, to hum `x` ko map se erase kar dete hain. Uske baad `O x` phir allowed hai, kyunki `x` key nahi hai. Hamara "open ka matlab key" idea ise aasan banata hai: band karna `bal.erase(x)` hai. Aazmane ke liye ek book:

```text
7
O 1
D 1 5
C 1
W 1 5
W 1 5
C 1
O 1
```

Broken entries 3 (balance 5 hai, 0 nahi) aur 5 (account ke paas 0 hai, aur 0 < 5) hain. Entry 4 account khaali karti hai, entry 6 use band karti hai, entry 7 use phir kholti hai. Final map `{1: 0}` hai. Hamare brute force ko bhi ek naya rule chahiye hota: "open" ab "`O` entry hai" nahi raha, kyunki `O` ke baad `C` aa sakta hai. Ye dekhne ki achhi jagah hai ki map ko badalna history se aasan kyun hai.

**Variant 4: transfer ya withdrawal credit limit `L` tak overdraw kar sakta hai.** Sirf checks badalte hain: `bal[x] - v >= -L`. Balances ab negative ho sakte hain, to 64-bit type aur bhi zaroori hai, aur assert "balance kabhi negative nahi hota" ab sach nahi hai. `L = 10` ke saath ye book lo:

```text
5
O 1
O 2
D 2 5
T 1 2 8
T 2 1 3
```

`L = 10` ke saath kuch bhi broken nahi hai. Account 1 −8 par jaata hai aur phir −5 par, aur account 2 10 par khatam hota hai. `L = 0` ke saath, wahi book me entry 4 broken hai, kyunki account 1 ke paas 0 hai aur transfer 8 ka hai, aur final balances `1 3` aur `2 2` hain. Dono results limit ko parameter bana kar real program se aaye hain.

**Variant 5: kai branches ek saath likhti hain.** Tab 2 entries ek hi balance ko dono ke likhne se pehle padh sakti hain, aur "check, phir apply" threads ke beech ab safe nahi rehta. Ye concurrent programming ki race condition hai. Ise check aur apply ke aas-paas lock se, ya database me transaction se solve karte hain. Ek thread me check aur apply ka order matter karta hai, aur kai threads me un 2 ki ek saath atomicity matter karti hai.

### Aam galtiyan

| Galti | Kya print hota hai | Verdict | Kaise dekho | Test jo pakadta hai |
|---|---|---|---|---|
| Balance badlo, phir check karo | sahi `BROKEN i`, galat balances (Example 1 par `3 -50`) | WA | broken branch par breakpoint, `print bal` | withdrawal ya transfer balance se bas upar wale tests |
| Transfer ke liye `x ≠ y` bhool jao | Example 2 par `BROKEN 5` ki jagah `BROKEN 6` | WA | `allowed` me conditional breakpoint `x == y` | enough paise ke saath self-transfer |
| Account check karne ke liye `bal[x]` use karo (C++) | Example 2 par ek 2nd account `8 70` | WA | check se pehle aur baad `print bal` | kabhi na khule account ko chhuna, phir usi me deposit |
| Balances `int` me rakho (Java) | Example 2 par `5 -1294967296` | WA | `java -ea` aur balance par assert | 10^9 ke bahut saare deposits |
| `>=` ki jagah `>` likho | Example 3 par `BROKEN 3` aur `2 10` | WA | tie ko haath se chalao | bilkul poora balance lene wala withdrawal |
| Khule account par `O x` apply karo | Example 6 par `BROKEN 5` aur `4 1` | WA | `apply` me `bal[x] = 0` se pehle `assert(!bal.count(x));` | deposit ke baad dobara kholi gayi account |
| Account numbers ko text ki tarah sort karo (JavaScript) | Example 4 par `100`, `1000000000`, `20`, `3` | WA | sort se pehle keys print karo | alag lambai ke account numbers |
| Har check ke liye history replay karo | sahi answer, par bahut der baad | TLE | bade test par `time` | 10^5 entries wale tests |
| Aise accounts print karo jo kabhi khule nahi | ek extra line | WA | count ko map ke size se milao | chhoti random books, brute force se milakar |
| Account number se indexed array use karo | crash ya bahut memory (10^9 cells) | RE ya MLE | pehle constraints padho | 10^9 account number |

### Related problems (milte-julte sawaal)

- `overflowing-area-total`: ek overflow jise sanitizer 1 line me naam deta hai. Ye hamare galat raasta 4 ka hi parivaar hai, par wahan tool madad karta hai.
- `checked-schedule-gaps`: pehle state par rule check karo, phir state badlo. Ye wahi aadat sikhata hai.

### Interview ke agle sawaal

- **Kya ise array se kar sakte ho?** Sirf account numbers compress karne ke baad. Saari entries padho, numbers collect karo, sort karo aur duplicates hatao, aur har number ko uski position do. Phir us size ke 2 arrays use karo. C reference aise hi kaam karta hai, aur ye map ko hata deta hai. Sort ke liye wahi O(n log n) lagta hai.
- **Tree map kyun, hash map kyun nahi?** Printing sorted order me hai, to tree map order muft me deta hai. Hash map average me O(1) hai, par keys ka bura set kuch implementations me ise slow bana sakta hai, aur aakhir me sort chahiye. 10^5 ke liye dono theek hain.
- **Agar book me 10^8 entries hon aur memory me na aayein?** Humein kabhi poori book nahi chahiye: hum ek baar me ek entry padhte hain aur sirf map rakhte hain. Memory accounts ki sankhya par depend karti hai, entries ki par nahi. Agar accounts bhi na aayein, to hum accounts ko number ke hisaab se machines me baant dete hain, par tab 2 machines ke beech transfer ko aisa protocol chahiye jisme dono changes ya to dono ho ya koi nahi.
- **Ise test kaise karoge?** Ek aise brute force se jo saaf taur par sahi ho, hazaaron chhoti random books par jinme kam account numbers hon, taaki opens, repeats aur self-transfers aam hon. Phir har rule ke liye 1 test, har tie ke liye 1, aur speed aur numbers ke size ke liye bade tests.
- **Agar amount 0 ho sakta ho?** Tab `D x 0` bhi valid entry hai, aur "balance kam se kam `v` hai" har open account ke liye sach hai. Aur kuch nahi badalta.
- **Agar output ka order balance se ho?** Tab hum map ko jodiyon ki list me copy karte hain aur list ko balance se sort karte hain, tie todne ke liye account number ke saath. Simulation nahi badalta.

**Revision card:** har entry ke liye, rule ko aise look-ups se check karo jo insert nahi karte, apply tabhi karo jab paas ho, aur sirf pehla broken index rakho. `O` ke liye `x` open nahi hona chahiye. `D` ke liye `x` open hona chahiye. `W` ke liye `x` open aur `bal[x] ≥ v`. `T` ke liye dono open, `x ≠ y` aur `bal[x] ≥ v`. Balances 64-bit hain. Accounts ko numeric order me print karo. Sanitizers logic bugs par chup rehte hain, to debugger me broken branch par ruko aur map print karo. O(n log n).

**Pehle check karo, baad me badlo, aur check ko kabhi likhne mat do: tab pehli broken entry aur har balance sahi aate hain, aur debugger tumhein wo pal dikhata hai jab wo sahi nahi hote.**
