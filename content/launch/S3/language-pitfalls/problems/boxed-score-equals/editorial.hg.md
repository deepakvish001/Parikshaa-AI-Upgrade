## Samasya

**Ek leaderboard ki 2 copies di hain, `n` ranks ke saath, har rank me ek player ka naam aur points. Wo ranks gino jahan 2 copies me naam same hai, wo ranks jahan points same hain, aur wo ranks jahan dono same hain.**

```
Input:
4
asha 120
ravi 95
meera 300
dev 50
asha 120
ravi 300
meera 300
kabir 50

Output:
3 3 2
```

Rank 1 dono servers par `asha 120` hai: same naam aur same points. Rank 2 me naam same hai, `ravi`, par 95 ke saamne 300. Rank 3 dono par `meera 300` hai. Rank 4 me points same hain, 50, par `dev` ke saamne `kabir`. To 3 ranks naam share karti hain (1, 2, 3), 3 points share karti hain (1, 3, 4), aur 2 dono share karti hain (1 aur 3).

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Hum rank by rank compare karte hain.** Server A ki rank `i` sirf server B ki rank `i` se compare hoti hai. Hum kabhi list me kahin aur naam nahi dhoondhte.
- **3 alag counts.** Same naam aur alag points wali rank sirf 1st count me judti hai. Same points aur alag naam wali rank sirf 2nd count me judti hai. Jo rank dono par sahmat hai wo 3 counts me judti hai.
- **Naam shabd hain.** 1 se 10 lowercase letters. Ek naam ek hi list me kai baar aa sakta hai.
- **Points 0 se 10^6 tak ke poore numbers hain.** Wo aaraam se `int` me aate hain.

Hal pata nahi, par dhaancha pata hai:

```
read both lists -> for each rank i: compare the names, compare the points -> add to the counts -> print 3 numbers
```

Yahan dhoondhne ko koi algorithm nahi hai. Sirf 1 sawaal hai: tumhari language ke liye "same" ka matlab kya hai?

> **Note:** Ye chapter language ke jaalon ke baare me hai. Python aur JavaScript me string ya number par `==` (ya `===`) contents compare karta hai. Java me object par `==` ye compare karta hai ki kya 2 references ek hi object ki taraf ishaara karte hain. `String` aur `Integer` objects hain. C++ me `std::string` par `==` contents compare karta hai, par 2 `char` pointers par `==` 2 addresses compare karta hai. Is problem ke galat solutions sahi solutions se 1 character door hain.

### Input ke sawaal

- Kitni ranks? **20000 tak.** Yaani kul 40000 lines ka input, lagbhag 0.5 MB. Hum use ek baar padhte hain.
- Naam kitna lamba? **1 se 10 lowercase letters.** Koi space nahi, to naam 1 token hai.
- Points kitne bade? **0 se 10^6.** Unme se bahut saare 127 se upar hain, jo Java me bahut maayne rakhta hai, jaise hum dekhenge.
- Kya server B ke naam server A wale "same strings" hain? Wo input se alag-alag padhe jaate hain, to Java aur C++ me har ek memory ka apna alag tukda hai, chahe letters barabar hon.

### Output ke sawaal

- Kitni lines? **Theek 1:** 3 counts, 1 space se alag, order naam, points, dono.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** sample → `3 3 2`.

**Kyun ye example?** Isme har tarah ki rank hai: dono barabar (rank 1 aur rank 3), sirf naam barabar (rank 2), aur sirf points barabar (rank 4). Barabar points me chhoti values hain, 120 aur 50, aur 1 badi value, 300. Jo program chhote points sahi aur bade points galat karta hai wo yahan dikh jaayega.

**Example 2:** server A `zoya 128`, `zoya 1000000`, `om 127` aur server B `zoya 128`, `ira 1000000`, `om 127` → `2 3 2`.

**Kyun ye example?** Ye theek Java ke ek kinaare par baitha hai: 127 aur 128. 3 ranks ke points barabar hain, aur sabse badi allowed value, 1000000, unme hai. Jo program sochta hai ki 128 aur 128 alag hain, jabki 127 aur 127 same, wo yahan `2 1 1` print karta hai.

**Example 3:** server A `neel 0`, `neel 5` aur server B `neel 7`, `neel 5` → `2 1 1`.

**Kyun ye example?** Ek hi list ki dono ranks par same naam aata hai. 0 points allowed hain. Sirf rank 2 dono par sahmat hai. Ye sabse chhota case hai jahan 3 counts ek doosre se alag hain: 2, 1 aur 1.

Hamare haathon ne kya kiya? Humne 2 naamon ke letters dekhe aur poocha "same letters?". Humne 2 numbers dekhe aur poocha "same value?". Humne kabhi nahi poocha "kya ye kaagaz ka same tukda hai?". Poori baat yahi hai: humne contents compare kiye, jagah nahi.

Observations:

- Har rank ek baar aur alag se check hoti hai, to kaam O(n) hai.
- "Same naam" ka matlab same order me same letters hi hona chahiye, aur kuch nahi.
- "Same points" ka matlab same number hona chahiye, 0 se 10^6 tak ki har value ke liye.

### Brute force

Chalo pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho, aur jo `==` wale loop se jitna ho sake alag ho. Python me har server ke pairs `(rank, name)` ko ek set me daalo, aur gino ki 2 sets kitne pairs share karte hain. `(rank, points)` ke saath yahi karo, aur "dono" ke liye `(rank, name, points)` ke saath.

```
names  = | {(i, nameA[i])} ∩ {(i, nameB[i])} |
points = | {(i, ptsA[i])}  ∩ {(i, ptsB[i])}  |
both   = | {(i, nameA[i], ptsA[i])} ∩ {(i, nameB[i], ptsB[i])} |
```

Ye saaf taur par sahi hai: pair `(i, x)` dono sets me theek tab hai jab dono servers ki rank `i` par `x` ho. Python sets strings aur integers ko value se compare karte hain. Iski cost kuch extra memory ke saath O(n) hai, to ye har test ke liye achha checker hai.

### Optimal

Ek hi loop:

```
sameName = samePoints = sameBoth = 0
for i from 0 to n - 1:
    nameEq = (nameA[i] has the same letters as nameB[i])
    ptsEq  = (ptsA[i] has the same value as ptsB[i])
    add 1 to sameName if nameEq, to samePoints if ptsEq, to sameBoth if both
print sameName, samePoints, sameBoth
```

Ye sahi kyun hai? Har rank ek baar dekhi jaati hai, aur har counter theek tab badhta hai jab uski condition sach ho, to loop ke baad har counter un ranks ki ginti hai jahan uski condition sach hai. Bas har language me "same letters" aur "same value" sahi karna bachta hai, aur 3 jaal wahin rehte hain.

**Jaal 1: Java `Integer ==`.** Ek Java programmer points ko `List<Integer>` me rakhta hai, jaisa story ishaara karti hai, aur `if (ptsA.get(i) == ptsB.get(i))` likhta hai. Sample 3 par jawab sahi hai. **Lekin ye galat jawab deta hai!** Sample 1 par ye `3 3 2` ki jagah `3 2 1` print karta hai. Rank 1 (120) aur rank 4 (50) barabar gine jaate hain, par rank 3 (300 aur 300) nahi.

Kyun? `List<Integer>` `int` nahi rakh sakti. Wo `Integer` objects rakhti hai. Jab tum list me 300 daalte ho, Java `Integer.valueOf(300)` call karta hai, jo naya object banata hai. Phir `ptsA.get(i) == ptsB.get(i)` 2 references compare karta hai: "kya ye same object hai?". 2 alag objects jinme dono me 300 hai, same object nahi hain, to jawab false hai. Par chhoti values ke liye Java kuch alag karta hai: wo -128 se 127 tak har value ke liye 1 shared object rakhta hai, jise Integer cache kehte hain. `Integer.valueOf(120)` har baar wahi shared object lautata hai. To 2 lists jinme dono me 120 hai sach me same object rakhti hain, aur `==` sanyog se true hai. Hamari machine par `127 == 127` ne `true` print kiya aur `128 == 128` ne `false`. Isiliye Example 2 127 aur 128 ke aas-paas bana hai.

Ye sabse kroor tarah ka bug hai. Har chhota sample pass hota hai, aur program tabhi fail hota hai jab asli numbers bade hote hain. Usse bhi bura, cache ka kinaara khiskaaya ja sakta hai: option `-XX:AutoBoxCacheMax=1000` ke saath hamare usi program ne 128 ke liye `true` print kiya. To ek program 1 machine par pass aur doosri par fail ho sakta hai.

Fixes:

- `ptsA.get(i).equals(ptsB.get(i))` andar ki values compare karta hai.
- Pehle unbox karo: `int x = ptsA.get(i);` aur 2 `int` ko `==` se compare karo. `(int) ptsA.get(i) == ptsB.get(i)` bhi chalta hai, kyunki `int` ko `Integer` se compare karna `Integer` ko unbox kar deta hai.
- Ya points ko shuru se `int[]` me rakho.

**Jaal 2: Java `String ==`.** Ek doosra Java programmer points ko `int[]` me rakhta hai, to jaal 1 ho hi nahi sakta, aur naamon ke liye `if (nameA[i] == nameB[i])` likhta hai. **Lekin ye galat jawab deta hai!** Sample 1 par ye `0 3 0` print karta hai: is program ke hisaab se ek bhi rank ka naam same nahi.

Wajah pehle wali hi hai. `String` ek object hai, aur `==` references compare karta hai. `nextToken()` ka har call line se kaate gaye token ke liye naya `String` object banata hai. To server A ka `asha` aur server B ka `asha` same letters wale 2 alag objects hain, aur `==` false hai. `Integer` ke ulat, ye har us test par fail hota hai jisme kam se kam 1 barabar naam ho, chhota ho ya bada.

Log kyun maante hain ki strings ke liye `==` chalta hai? Kyunki chhote test programs me wo string literals likhte hain. Hamari machine par `String s = "asha", t = "asha"; s == t` ne `true` print kiya. Java source code ke har literal ke liye 1 shared object rakhta hai, string pool. Input se padhi strings pool me nahi hoti. Fix hai `nameA[i].equals(nameB[i])`, ya `Objects.equals(x, y)` agar koi value `null` ho sakti ho. Tum dono strings par `intern()` call karke unhe pool me daal sakte ho, aur phir `==` chalta hai, par wo slow hai aur 1 side par bhoolna aasaan hai.

> **Note:** Java me `==` sirf primitives ke liye use karo: `int`, `long`, `char`, `boolean`, `double`. Har object ke liye, `String`, `Integer`, `Long` aur tumhari apni classes samet, `equals` use karo. Aur `equals` type bhi check karta hai: hamari machine par `Integer.valueOf(128).equals(128L)` ne `false` print kiya, kyunki 128L ek `Long` hai.

**Jaal 3: C++ `char*` ==.** C++ me sahi code `std::string` ke saath `nameA[i] == nameB[i]` hai, kyunki `std::string` `==` ko characters compare karne ke liye define karta hai. Par jisne C seekha hai wo programmer naamon ko `scanf("%s", ...)` se `char` arrays me padhta hai aur `const char* x = nameA[i]; const char* y = nameB[i]; if (x == y)` likhta hai. **Lekin ye galat jawab deta hai!** Sample 1 par ye `0 3 0` print karta hai, bilkul jaal 2 ki tarah. `char*` ek address hai. `x == y` poochta hai ki kya 2 naam memory me same jagah se shuru hote hain. Wo 2 alag arrays ki 2 alag rows hain, to kabhi nahi hote. `-Wall -Wextra` ke saath compiler ne koi warning nahi di: 2 pointers compare karna bilkul legal C++ hai. Fix hai `strcmp(x, y) == 0`, ya `std::string` me padhna.

**C++.** Naamon ko `vector<string>` me aur points ko `vector<int>` me padho. Ab dono `==` value comparisons hain. Fast I/O ke saath 40000 tokens palak jhapakte padh liye jaate hain.

**Java.** `BufferedReader` aur `StringTokenizer` se padho. Hamara reference jaan-boojhkar `List<String>` aur `List<Integer>` rakhta hai, ye dikhane ke liye ki collections theek hain jab tak har comparison `equals` ho.

**Python.** `==` strings aur integers ke contents compare karta hai. Python ka jaal doosra operator hai: `is` identity compare karta hai. Hamari machine par `int('256') is int('256')` ne `True` print kiya aur `int('257') is int('257')` ne `False`, kyunki CPython bhi chhote integers cache karta hai. To values ke liye kabhi `is` use mat karo.

**JavaScript.** Strings aur numbers primitive values hain, to `===` contents compare karta hai. (`new String("asha")` object Java wala jaal wapas le aayega, par uski kisi ko zaroorat nahi.)

**C.** `strcmp(a, b) == 0` ke saath `char` arrays, aur `==` ke saath `int` points.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Java: kya `String` ya `Integer` ka har comparison `equals` se likha hai (ya `int` me unbox karne ke baad kiya hai)?
- C++: kya naam `std::string` hain, ya agar `char` arrays hain to `strcmp` se compare hote hain?
- Kya server A ki rank `i` server B ki rank `i` se compare hoti hai, kisi aur rank se nahi?
- Kya "dono" sirf un ranks ko ginta hai jahan naam aur points saath me sahmat hain?
- Kya 3 counts 1 line par order naam, points, dono me print hote hain?

[[code-tabs]]

C++ code naamon ko `std::string` aur points ko `int` rakhta hai, to plain `==` contents compare karta hai. Java code `List<String>` aur `List<Integer>` rakhta hai aur har pair ko `equals` se compare karta hai. Python code `==` use karta hai, jo Python me hamesha values compare karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur har rank ka comparison dekhte hain.

[[visual:equals-dry-run]]

Rank 1: `asha 120` ke saamne `asha 120`. Same naam, same points: 3 counts 1 par jaate hain. Rank 2: `ravi 95` ke saamne `ravi 300`. Sirf same naam: naam count 2 hai. Rank 3: `meera 300` ke saamne `meera 300`. Phir dono: counts 3 naam, 2 points, 2 dono hain. Rank 4: `dev 50` ke saamne `kabir 50`. Sirf same points: points count 3 ho jaata hai. Jawab `3 3 2` hai.

### Apni machine par kaise pakdo

Har jaal ko apna input chahiye. Jaal 1 ke liye 128 ya usse zyaada ke barabar points test karo, jaise Example 2: `==` wala version `2 3 2` ki jagah `2 1 1` print karta hai. Jis test me har value 128 se neeche ho wo ise nahi pakad sakta, aur hamare hidden tests me aisi values ka poora group hai ye dikhane ke liye ki wahan sirf naam ka check decide karta hai. Jaal 2 aur 3 ke liye 1 barabar naam wala koi bhi test chalta hai: toote versions hamesha 0 naam ginte hain. Agar tumhara Java code kabhi aise count ke liye 0 print kare jo 0 nahi ho sakta, to objects ke beech `==` dhoondho. Ek chhota experiment bhi madad karta hai: 1 line jodo jo 1000 ki 2 barabar values ke liye `ptsA.get(0) == ptsB.get(0)` print kare. Agar wo `false` print kare, to tumhare program me us tarah ka har `==` ek bug hai jo kaafi bade number ka intezaar kar raha hai. Modern IDEs 2 `String` ya 2 `Integer` ke beech `==` ko warning se mark karte hain; wo warnings padho.

**Time complexity:** O(n + naamon ki kul length). Har rank ek baar compare hoti hai, aur 2 naam compare karna 10 letters tak dekhta hai.

**Space complexity:** server B padhte waqt server A ko rakhne ke liye O(n).

Dilchasp observations:

- **Primitives ke liye `==` ka matlab "same value" aur objects ke liye "same object" hai.** Yahi poora Java rule hai, aur ye dono Java jaal samjha deta hai.
- **Integer cache ek galat program ko sahi dikhata hai.** Ye jaal 1 ko -128 se 127 tak ki har value par chhupa deta hai, jo zyaadatar chhote samples ko cover karta hai.
- **Input se padhi strings kabhi same object nahi hoti.** To un par `==` "kabhi-kabhi galat" nahi hai: wo har barabar pair par galat hai.
- **C++ me yahi idea doosri shakal me hai.** `char*` memory ka ek reference hai; us par `==` addresses compare karta hai, bilkul objects par Java `==` ki tarah.

Humne ise kaise test kiya:

- Set wale brute force ne har chhota test check kiya.
- Samples 1 aur 2 me 127 se upar ke barabar points hain, jo jaal 1 ko pakadte hain. 1 edge test me theek 127 aur 128 hain.
- Har sample me barabar naam hain, jo jaal 2 aur 3 ko pakadte hain.
- Tests ka 1 group har value 0 se 127 me rakhta hai. Wahan jaal 1 pass hota hai aur naam wale jaal phir bhi fail hote hain, jo dikhata hai ki har jaal ko apna test chahiye.
- Bade tests me 20000 ranks hain, lagbhag 0.5 MB input, aisi copies ke saath jo lagbhag 3 me se 2 ranks par sahmat hain.

Aam galtiyan:

- `List<Integer>` ya `List<Long>` par `list.get(i) == list2.get(i)`.
- Input se padhi 2 `String` par `s == t`.
- C++ me 2 `char*` ya `char` arrays par `x == y`.
- `Integer.equals(Long)`, jo hamesha false hai kyunki types alag hain.
- Python me `==` ki jagah `is`.

Is chapter ke related problems: `lookup-without-insert` (ek aur case jahan C++ operator dikhne se zyaada karta hai) aur `epsilon-price-match` ("barabar" ka ek aur matlab, floating point numbers ke liye).

Interview follow-ups:

- **Agar Java me naam gayab ho sakta ho, `null` likha ho?** Jab `a` `null` ho to `a.equals(b)` `NullPointerException` phenkta hai. `Objects.equals(a, b)` use karo, jo kisi bhi side ka `null` sambhaal leta hai.
- **Agar points 10^18 tak ja sakein aur `List<Long>` me rahein?** Wahi jaal, wahi kinaara. `Long.valueOf` bhi -128 se 127 tak har value ke liye 1 shared object rakhta hai, aur `Integer` ke ulat, ye range kisi option se khiskaayi nahi ja sakti. To 2 `Long` objects par `==` chhoti values ke liye sahi aur badi values ke liye galat hai. `equals` use karo, ya compare karne se pehle dono sides ko `long` me unbox karo.
- **Agar naamon ko upper aur lower case ki parwaah kiye bina compare karna ho?** Java me `a.equalsIgnoreCase(b)` use karo; C++ me dono ko lower case me badalkar 2 strings compare karo.
- **Agar 2 servers same players ko alag order me list kar sakein?** Tab rank-by-rank comparison galat sawaal hai. Har `(name, points)` pair ko `HashMap<String, Integer>` ya `map<string, int>` me gino aur counts compare karo; map ke andar Java tumhare liye `equals` aur `hashCode` use karta hai.

**Revision card:** Java me objects par `==` references compare karta hai: `String`, `Integer` aur har doosre object ke liye `equals` use karo, ya `int` me unbox karo. `Integer ==` sirf -128 se 127 tak chalta hai (cache) aur 128 par fail hota hai. Input se padhi strings kabhi ek doosre ke `==` nahi hoti. C++ me `std::string ==` letters compare karta hai, par `char*` == addresses compare karta hai: `strcmp` use karo. Python me `==` use karo, `is` kabhi nahi.

**Contents compare karo, jagah nahi: Java me har object ke liye `equals`, C++ me `std::string` ya `strcmp`, aur `==` ko primitive values ke liye rakho.**
