## Samasya

**`n` cards ke numbers aur ek target `T` diya hai. Numbers ke aise alag-alag pairs `{u, v}` gino jinme `u ≤ v` aur `u + v = T` ho, aur jo 2 alag cards se ban sakein. Kisi number ki khud ke saath jodi ke liye us number wale 2 cards chahiye.**

```
Input:
7 6
1 5 3 3 7 -1 5

Output:
3
```

3 jodiyan hain `{1, 5}`, `{3, 3}` aur `{-1, 7}`. Jodi `{1, 5}` 5 wale kisi bhi card se ban sakti hai, par ye numbers ka 1 hi pair hai, isliye ek baar ginti hai. `{3, 3}` chalti hai kyunki 3 wale 2 cards hain.

## Samasya samjho

Turant code par mat koodo. Pair-sum wala problem jaana-pehchaana lagta hai, aur isi wajah se galti se thoda alag sawaal hal kar dena aasaan hai. To statement dheere padhte hain aur wo hisse mark karte hain jo jawab tay karte hain.

- **Hum numbers ke pairs ginte hain, cards ke pairs nahi.** Agar 3 cards par 1 hai aur 2 cards par 5, to 2 cards chunne ke 6 tareeke hain jinka jod 6 hai, par jodi sirf 1 hai: `{1, 5}`.
- **Jodi me koi kram nahi.** `{1, 5}` aur `{5, 1}` ek hi jodi hai. Ise `u ≤ v` ke saath likhna bas ek baar naam dene ka tareeka hai.
- **Jodi 2 alag cards use karti hai.** `{3, 3}` ke liye 3 wale 2 cards chahiye. 3 wala ek card khud se jodi nahi bana sakta.
- **Numbers negative ya 0 ho sakte hain, aur `T` bhi.** `T = 6` ke liye `{-1, 7}` ek jodi hai, aur `T = 0` ke liye `{0, 0}` jodi hai jab 2 zero hon.
- **Jawab 0 ho sakta hai.** Agar koi 2 cards jodkar `T` nahi dete, to 0 print karo.

> **Note:** Interview me kisi bhi "pairs gino" task ka pehla sawaal hai "kis cheez ke pairs?". Positions ke pairs, values ke pairs, kram wale ya bina kram ke: har ek alag problem hai aur uska jawab alag. Code se pehle poochho.

Hal ka dhaancha, hal jaane se pehle:

```
read n, T and the n numbers -> count the different jodis -> print 1 number
```

### Input ke sawaal

- Kitne cards? **1 se 2 · 10^5 tak.** 1 card ho to jawab 0 hai.
- Number kitna bada? **-10^9 se 10^9 tak.** Ye 0 ya negative ho sakta hai.
- `T` kitna bada? **-2 · 10^9 se 2 · 10^9 tak.** Ye theek 2 cards ke jod ki range hai.
- Kya numbers dohraaye ja sakte hain? **Haan,** kitni bhi baar. Yahi is problem ka dil hai.
- Kya cards kisi kram me hain? **Nahi.** Jaise aate hain waise aate hain, sorted nahi.

### Output ke sawaal

- Kya print karna hai? **1 integer, alag jodiyon ki ginti.**
- Ye kitna bada ho sakta hai? Har jodi ka chhota number `u` alag hota hai, aur bada number `v = T - u` `u` se tay ho jaata hai. To 2 jodiyan kabhi koi number share nahi karti, aur ye zyada se zyada `n / 2` hain: **zyada se zyada 10^5.** Ye `int` me aata hai.
- Kya overflow ka khatra hai? **Haan, beech ke kaam me.** `x` ka partner `T - x` hai. `T = 2 · 10^9` aur `x = -10^9` ke saath ye `3 · 10^9` hai, jo sabse bade `int`, `2,147,483,647`, se zyada hai. Isliye `T`, cards ke numbers aur `T - x` 64-bit hone chahiye: C++ me `long long`, Java me `long`.

Ab pata hai theek kya ginna hai. Chalo ginne ka tareeka dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote decks haath se aazmaate hain.

**Example 1:** Sample 1, `T = 6`, cards `1 5 3 3 7 -1 5` → `3`.

**Kyun ye example?** Isme sab kuch ek saath hai: 2 alag numbers ki jodi (`{1, 5}`), khud ke saath number ki jodi jo chalti hai (`{3, 3}`, 2 copies), negative number wali jodi (`{-1, 7}`), aur ek dohrai hui jodi (doosra 5 `{1, 5}` phir banata hai). Ye itna chhota hai ki dimaag me rakh sako.

**Example 2:** Sample 2, `T = 10`, cards `5 4 6 6` → `1`.

**Kyun ye example?** Number 5 apna hi partner hai, `5 + 5 = 10`, par sirf 1 card par 5 hai. To `{5, 5}` jodi **nahi** hai. Udhar `{4, 6}` 2 tareekon se banti hai (kisi bhi 6 se) aur phir bhi ek baar ginti hai. Jawab 1 hai.

**Example 3:** Sample 3, `T = -4`, cards `1 2 3` → `0`.

**Kyun ye example?** Koi 2 cards jodkar `T` nahi dete. Jawab 0 hai, aur code ko 0 print karna hai, khaali nahi chhodna.

**Example 4:** `T = 0`, cards `0 0 3 -3` → `2`.

**Kyun ye example?** Dono tarah ki jodi aati hai: 2 zero se `{0, 0}`, aur 2 alag numbers se `{-3, 3}`. Ye chhota hai, par ek mashhoor shortcut ko tod deta hai jo hum aage dekhenge.

Chalo card 0 se shuru karte hain aur Example 1 haath se karte hain, jaise koi insaan karega. Insaan ab tak dekhe numbers ki ek list rakhta hai, aur har naye card par poochhta hai "kya mera partner pehle se list me hai?".

- Card 0 par 1 hai. Iska partner `6 - 1 = 5` hai. Ab tak kuch nahi dekha. Koi jodi nahi. Ab seen = {1}.
- Card 1 par 5 hai. Iska partner `6 - 5 = 1` hai. 1 dekha ja chuka hai. **Jodi `{1, 5}`.** Seen = {1, 5}.
- Card 2 par 3 hai. Iska partner `6 - 3 = 3` hai. 3 abhi tak nahi dekha (ye card tab tak "seen" nahi jab tak iska kaam khatam na ho). Koi jodi nahi. Seen = {1, 5, 3}.
- Card 3 par 3 hai. Iska partner 3 hai, aur 3 dekha ja chuka hai: pehle wala card. **Jodi `{3, 3}`.** Seen {1, 5, 3} hi rehta hai.
- Card 4 par 7 hai. Iska partner `6 - 7 = -1` hai. Nahi dekha. Seen = {1, 5, 3, 7}.
- Card 5 par -1 hai. Iska partner `6 - (-1) = 7` hai. Dekha hua. **Jodi `{-1, 7}`.** Seen = {1, 5, 3, 7, -1}.
- Card 6 par 5 hai. Iska partner 1 hai, dekha hua. Jodi phir se `{1, 5}` hai. **Ye hamare paas pehle se hai,** to ginti 3 hi rehti hai.

Jawab 3 hai.

Observations:

- **"Kya mera partner pehle se hai?" ek set wala sawaal hai.** Hume sirf ye jaanna hai ki number dikha ya nahi, kitni baar ya kahan, ye nahi.
- **Daalne se pehle check karna `{x, x}` ko muft me sambhaal leta hai.** Jab card `i` apna partner poochhta hai, set me sirf usse pehle ke cards hain. To number khud ko tabhi paata hai jab kisi pehle wale card par wahi number ho: theek "2 copies" wala niyam.
- **Ek hi jodi kai baar mil sakti hai.** Card 6 ko `{1, 5}` phir mili. Isliye ek doosra set chahiye: pehle mil chuki jodiyan.
- **Jodi ka naam uska chhota number hai.** `T` fixed ho to `u` se `v = T - u` tay hota hai. To pair `{u, v}` ko akele number `min(u, v)` ki tarah rakh sakte hain. Ye lesson ke `x * BIG + y` jaisa pair key hai, par yahan pair itna bandha hua hai ki 1 number hi unique naam hai.

**Pehle ek galat raasta.** Sabse jaldi wala idea: "saare numbers ek set me daalo, phir set ke har number `x` ke liye dekho ki `T - x` bhi set me hai ya nahi, aur `x ≤ T - x` ho to gino." Example 2 par aazmao: set {5, 4, 6} hai. `x = 4` ke liye `T - x = 6` set me hai: ginti 1. `x = 5` ke liye `T - x = 5` set me hai (ye khud `x` hai!): ginti 2. **Lekin ye galat jawab hai!** Jawab 1 hai, kyunki sirf 1 card par 5 hai. Saare numbers ka set bhool chuka hai ki har number kitne cards par tha, to wo "5 ek baar" aur "5 do baar" me fark nahi kar sakta. **Seekh: jab number apna hi partner ho sakta hai, to check card ko khud se jodi nahi banane de. Ya to daalne se pehle check karo, ya counts rakho.**

**Doosra galat raasta.** "Pair-sum problem ki tarah counting map se pairs gino: har card ke liye, partner wale pehle ke cards ki ginti jodo." Deck `1 1 1 5 5 5` aur `T = 6` par har 5 ko 3 pehle wale 1 milte hain, to ye 9 deta hai. **Lekin ye galat jawab hai!** Sawaal numbers ke alag pairs poochhta hai, aur wo sirf 1 hai: `{1, 5}`. **Seekh: "cards ke kitne pairs" aur "numbers ke kitne alag pairs" alag sawaal hain. Copies pehle ko guna kar deti hain aur doosre ko nahi badalti.**

**Teesra galat raasta.** "Count map lo. Har alag number `x` ke liye dekho uska partner hai ya nahi (agar `x` apna hi partner hai to 2 copies). Har jodi `{u, v}` do baar milti hai, ek baar `u` se aur ek baar `v` se, to 2 se bhaag do." Example 4 par alag numbers 0, 3, -3 hain. 0 apna partner hai aur 2 copies hain: hit. 3 ko -3 milta hai: hit. -3 ko 3 milta hai: hit. Ye 3 hits hain, aur `3 / 2 = 1`. **Lekin ye galat jawab hai!** Jawab 2 hai. Jodi `{0, 0}` apne akele number se sirf ek baar milti hai, to aadha karna use kaat deta hai. **Seekh: "symmetry ki wajah se" 2 se bhaag dene se pehle check karo ki har cheez sach me do baar gini gayi hai. Beech wala case, `u = v`, aksar nahi hota.**

### Brute force

Seedha tareeka statement ko shabd-ba-shabd follow karta hai: alag cards ka har pair aazmao, aur jin numbers ka jod `T` hai unke pairs ek set me rakho, taaki har jodi ek baar rahe.

```
jodis = empty set of pairs
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        if a[i] + a[j] == T:
            add (min(a[i], a[j]), max(a[i], a[j])) to jodis
print size of jodis
```

Ye saaf taur par sahi hai: `i < j` ka matlab 2 alag cards, to `{3, 3}` tabhi milti hai jab 2 teen hon, aur `(smaller, larger)` pairs ka set dohraav hata deta hai.

Ye kitna dheema hai? Ye `n(n - 1) / 2` pairs check karta hai. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` checks hain. 10^9 simple steps per second par bhi ye 20 second hai, 1 second ki limit ke saamne. Iska hamara C++ version bade tests par limit se bahut aage chalta hai. Kuch hazaar cards ke decks ke liye ye achha checker hai.

Barbaadi kahan hai? Har card `i` ke liye andar ka loop baaki saare cards ko scan karta hai sirf 1 sawaal ke liye: "kya number `T - a[i]` unme hai?". Hash set ye sawaal average O(1) me jawab deta hai.

### Optimal

Cards par ek baar chalo, 2 sets ke saath.

- `seen`: current card se pehle ke cards ke numbers.
- `found`: ab tak mili jodiyan, har ek apne chhote number ke roop me.

Har card `x` ke liye:

1. Partner `need = T - x` nikalo, 64 bits me.
2. Agar `need` `seen` me hai, to jodi `{x, need}` maujood hai. `min(x, need)` ko `found` me daalo. Agar wo pehle se hai, to set copy ko andekha kar deta hai.
3. `x` ko `seen` me daalo. Ye check ke **baad** aata hai, to card kabhi khud se jodi nahi banata.

Jawab `found` ka size hai.

Chalo is plan se Example 4 chalate hain, `T = 0`, cards `0 0 3 -3`:

| card | x | need | need seen me? | baad me found | baad me seen |
|---|---|---|---|---|---|
| 0 | 0 | 0 | nahi | {} | {0} |
| 1 | 0 | 0 | haan | {0} | {0} |
| 2 | 3 | -3 | nahi | {0} | {0, 3} |
| 3 | -3 | 3 | haan | {0, -3} | {0, 3, -3} |

`found` me 2 entries hain: 0 naam wali jodi `{0, 0}` hai, aur -3 naam wali jodi `{-3, 3}`. Jawab 2 hai, aur kuch bhi aadha nahi kiya gaya.

Aur Example 2, `T = 10`, cards `5 4 6 6`: card 0 (5) ko 5 chahiye, aur `seen` khaali hai, to koi jodi nahi. Card 1 (4) ko 6 chahiye, nahi dekha. Card 2 (6) ko 4 chahiye, dekha hua: `found = {4}`. Card 3 (6) ko phir 4 chahiye: `found` `{4}` hi rehta hai. Akela 5 kabhi partner nahi paata, kyunki jab usne dekha tab wo `seen` me nahi tha, aur baad ka koi card 5 nahi dikhata. Jawab 1 hai.

**Ye sahi kyun hai?** Koi bhi maujood jodi `{u, v}` lo: 2 alag cards `i < j` hain jinme `a[i] + a[j] = T`. Jab loop card `j` par pahunchta hai, card `i` pehle se `seen` me hai, aur `T - a[j] = a[i]`, to check safal hota hai aur `min(u, v)` `found` me jaata hai. To har asli jodi `found` me hai. Doosri taraf, `found` me kuch tabhi jaata hai jab koi card partner number wale pehle ke card se milta hai: 2 alag cards, to ye asli jodi hai. Aur 2 alag jodiyon ke chhote numbers alag hote hain, kyunki chhota number doosre ko `T - u` ki tarah tay kar deta hai. To `found` ka size theek jodiyon ki ginti hai.

**Ek tasveer jo madad karti hai.** Number line kheencho aur use `T / 2` par modo. Har number apne partner ke upar aa girta hai: `T = 6` ke liye 1 5 par girta hai, -1 7 par, aur 3 khud par, kyunki 3 theek mod par baitha hai. Jodi ek aisa mod-point hai jahan dono taraf card ho. Mod se door, "dono taraf" ka matlab 2 alag numbers, to har taraf 1 card kaafi hai. Theek mod par dono taraf wahi number hai, to 2 cards chahiye. Har jodi ko uske chhote number se naam dena wahi hai jo use mod ke us taraf se naam dena jo `T / 2` ke baayen hai, ya us par. Isiliye `min(x, need)` kabhi 1 jodi ko 2 naam nahi deta.

> **Note:** "Pehle check, phir insert" wala kram hi `{x, x}` ki poori chaal hai. 2 lines ki jagah badlo aur `x = T / 2` wala akela card `seen` me khud ko paa leta hai aur nakli jodi ban jaata hai. Kai pair problems me yahi jaal chhupa hota hai, to "insert se pehle check" ki aadat daalo.

**C++.**

```cpp
unordered_set<long long> seen, found;
for (int i = 0; i < n; i++) {
    long long x = a[i];
    long long need = t - x;
    if (seen.count(need)) found.insert(x < need ? x : need);
    seen.insert(x);
}
cout << found.size() << '\n';
```

`unordered_set` ke liye `seen.count(need)` 1 ya 0 hota hai, to ye "kya wo hai?" ki tarah kaam karta hai. Loop se pehle `reserve` bulaane se 2 · 10^5 numbers daalte waqt rehashing nahi hoti.

**Java.**

```java
HashSet<Long> seen = new HashSet<>(), found = new HashSet<>();
for (int i = 0; i < n; i++) {
    long x = a[i];
    long need = t - x;
    if (seen.contains(need)) found.add(Math.min(x, need));
    seen.add(x);
}
System.out.println(found.size());
```

Java set ke liye har `long` ko ek `Long` object me box karta hai. Ye C++ se dheema hai, par 2 · 10^5 numbers phir bhi 2 second ki limit ke kaafi andar hain. Partner `long` me hi nikalna hai: `int` ke saath `t - x` `T = 2 · 10^9` aur `x = -10^9` par wrap ho jaayega.

**Ginne ke aur tareeke, aur unka trade-off.**

- **Alag numbers par count map.** Har number gino, phir har alag number `u` ke liye uska partner `v = T - u` dekho: gino jab `u < v` aur `v` maujood ho, ya jab `u = v` aur `u` ki ginti kam se kam 2 ho. `u < v` use karne se (aadha karne ki jagah) har jodi apne chhote sire se ek baar gini jaati hai. Ye bhi O(n) hai, aur "2 copies" wala niyam saaf dikhata hai.
- **Sort, phir 2 pointers.** Numbers sort karo. `lo` shuru me aur `hi` ant me rakho. Agar `a[lo] + a[hi]` chhota hai to `lo` ko daayen le jao; bada hai to `hi` ko baayen; barabar hai to 1 jodi gino aur dono numbers ki har copy chhod do. Kyunki `lo < hi` alag positions hain, `{x, x}` tabhi ginti hai jab 2 copies hon. Ye O(n log n) hai aur isme hashing bilkul nahi chahiye, isiliye hamara C solution ise use karta hai: C me built-in hash set nahi hai.
- **Example 1 par 2 pointers.** Sort karne par cards `-1 1 3 3 5 5 7` hain. Pehle `-1 + 7 = 6`: jodi 1, aur dono sire apni copies ke aage badhte hain. Ab `1 + 5 = 6`: jodi 2, aur `lo` 1 ko chhodta hai jabki `hi` dono 5 chhodta hai. Ab `lo` aur `hi` 2 teen par khade hain, alag positions par: `3 + 3 = 6`, jodi 3. Pointers milte hain aur walk 3 par khatam hoti hai, wahi jawab.
- **Kaunsa chunein?** Hashing average O(n) hai aur cards ko unke kram me rakhti hai, jo tab zaroori hai jab sawaal "kaunsa card pehle" bhi poochhe. Sorting O(n log n) hai, uske koi bure cases nahi, extra hash memory nahi lagti, aur jodiyan muft me kram se mil jaati hain. Ginne ke liye 2 · 10^5 par dono theek hain. Dono jaanna hi asli baat hai: jab hashing mushkil ho (C, ya aise numbers jinhe hash karna kathin ho), to sorting backup hai.

**Complexity ke dabbe.** Brute force O(n²) hai. Isse behtar kya ho sakta hai? O(n log n) matlab sorting, aur abhi dekha ki wo chalta hai. O(n) matlab 1 pass jisme har card par O(1) kaam, jo hash set average me deta hai. O(n) se behtar nahi kar sakte, kyunki har card padhna padega: ek bina padha card bhi jodi poori kar sakta hai.

## Code likho

Plan chhota hai, to code bhi chhota hai. Pehle sanity checks:

- Kya `need = T - x` 64 bits me nikala gaya hai?
- Kya `need in seen` wala check `x` ke `seen` me jaane se **pehle** hota hai?
- Kya har jodi ek baar, apne chhote number ke roop me, rakhi gayi hai, taaki dohraav ginti na badhaayein?
- Kya jawab `found` ka size hai, safal checks ki ginti nahi?
- 1 card ke saath, ya koi jodi na ho to, kya code 0 print karta hai?
- Kya input tez padha ja raha hai? 2 · 10^5 numbers ke liye C++ me `ios::sync_with_stdio(false)` aur Java me chhota `In` reader chahiye.

**Brute force ke saath test karo.** Ginti wale solution par bharosa karne ka sabse tez tareeka stress test hai. 1 se 10 cards aur -5 se 5 tak ke numbers wale random decks banao, `T` ko 2 random cards ka jod chuno (taaki jodiyan hon), aur tez jawab ko brute force se milao. Itne chhote numbers ke saath copies aur `x = T / 2` baar-baar aate hain, to upar ke 3 galat raaste kuch hi koshishon me pakde jaate hain.

[[code-tabs]]

C++, Java, Python aur JavaScript versions 2 sets wala ek hi loop hain. C version iski jagah sort karke 2 pointers chalata hai, kyunki C me built-in hash set nahi hai; ye wahi jawab deta hai aur upar wale trade-off ka achha udaharan hai. JavaScript ke numbers 64-bit floats hain jo lagbhag 9 · 10^15 tak har poora number theek rakhte hain, aur hamare numbers size me 3 · 10^9 se neeche rehte hain, to uske `Set` me saade numbers surakshit hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum dekhte hain ki har card apna partner poochhta hai, aur 2 sets badhte hain.

[[visual:distinct-value-pairs-target-dry-run]]

Jodiyan cards 5, 3, -1 aur aakhri 5 par milti hain. Aakhri wali phir se `{1, 5}` hai, to `found` 3 numbers par hi rehta hai: 1, 3 aur -1. Program 3 print karta hai.

**Time complexity:** average O(n): har card hash set me 1 lookup aur zyada se zyada 2 inserts karta hai, har ek average O(1). `n = 2 · 10^5` ke liye ye kuch laakh set operations hain, brute force ke lagbhag `2 · 10^10` checks ke saamne.

**Space complexity:** 2 sets ke liye O(n). `seen` me zyada se zyada `n` numbers hain, aur `found` me zyada se zyada `n / 2`.

Dilchasp observations:

- **Pehle check, phir insert.** 2 lines ka kram tay karta hai ki card khud se jodi bana sakta hai ya nahi.
- **Kabhi-kabhi pair ko 1 number se naam diya ja sakta hai.** Jab `u + v = T` fixed ho, to `min(u, v)` `{u, v}` ka unique naam hai. Aam taur par pair ko pair key chahiye (`set<pair>` ya `x * BIG + y`), par hamesha poochho ki kya pair ek hisse se hi tay ho jaata hai.
- **Copies cards ki ginti badalti hain, numbers ki nahi.** 6 tareekon se bani jodi bhi 1 hi jodi hai.
- **Aadha karna risky hai.** `u = v` wali jodi sirf 1 sire se dikhti hai.
- **Sorting ek asli vikalp hai.** Bina hashing ke O(n log n), aur C me yahi swabhavik chunaav hai.

Humne ise kaise test kiya:

- Cards ke saare pairs wale brute force ne har chhota test check kiya.
- Aise decks jahan `T / 2` theek 1 card par hai, "saare numbers ka set" shortcut pakadte hain.
- Bahut copies wale decks, jaise `1 1 1 5 5 5`, cards ke pairs ginna pakadte hain.
- Aam jodiyon ke saath asli `{x, x}` jodi wale decks 2 se bhaag dena pakadte hain.
- `x = -10^9` ke saath `T = 2 · 10^9` se `T - x = 3 · 10^9` banta hai, jo `int` me nahi aata.
- 1.3 · 10^5 alag numbers ka deck jisme har number ka partner hai, sabse bada jawab deta hai.
- Chhote numbers aur bahut jodiyon wale 2 · 10^5 cards O(n²) double loop pakadte hain.

Aam galtiyan:

- Partner check karne se pehle `x` ko set me daal dena.
- Numbers ke alag pairs ki jagah (count map se) cards ke pairs ginna.
- 2 se bhaag dena jab `{x, x}` jodi ek baar gini gayi ho.
- `T - x` ko 32-bit `int` me nikalna.
- `found` ke size ki jagah har safal check ginna.

Is chapter ke jude problems: `next-number-present-count` (ek aur "kya partner hai?" sawaal, partner `x + 1` ke saath), `in-two-of-three-registers` (har list ka set, aur kab sorting behtar auzaar hai) aur `close-readings-nearby` (ek set jo sirf haal ke cards ki window rakhta hai).

Interview ke follow-ups:

- **Agar jodiyan print karni hon, ginni nahi?** Unhe `found` me rakho aur ant me `found` sort karo, ya sorted 2-pointer tareeka use karo, jo unhe `u` ke badhte kram me deta hai.
- **Agar sawaal cards ke pairs ka ho?** Tab copies maayne rakhti hain: count map lo aur har card ke liye partner number wale pehle ke cards ki ginti jodo. Tab jawab lagbhag `n² / 2` tak ja sakta hai aur 64 bits chahiye.
- **Agar target ek fark ho, `v - u = D`?** `x` ka partner `x + D` (ya `x - D`) hai. `D = 0` ke liye wahi "2 copies" niyam aata hai.
- **Agar bahut se targets hon, har sawaal ka ek?** Ek baar sort karo aur har sawaal par 2 pointers chalao, har ek O(n); ya jab numbers kam hon, har mumkin jod ka jawab pehle se nikaal lo.
- **Agar koi dushman numbers aise chune ki tumhara hash set dheema ho jaaye?** Sorted tareeka lo, ya random seed wala hash. Seekhne ke liye saada set theek hai.

**Revision card:** cards par chalo; `need = T - x` 64 bits me; agar `need` `seen` me hai to `min(x, need)` `found` me daalo; phir `x` `seen` me daalo; `found` ka size print karo. Average O(n). Jaal: check se pehle insert, card pairs ginna, aadha karna, `int` overflow.

**Jab ek hi cheez se do baar pair ban sakta ho, to insert se pehle set check karo, aur ginne se pehle tay karo ki "alag pairs" ka matlab kya hai.**
