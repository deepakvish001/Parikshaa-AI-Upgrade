## Samasya

**`n ≤ 8` dost har ek ek gift dete hain aur ek gift paate hain. Koi khud ko ya apne roommate ko nahi deta. Print karo ki kitne ways hain, aur har way dictionary order me.**

```text
Input    Output
3        2
0 0 0    2 3 1
         3 1 2
```

Kisi ka roommate nahi hai. Agar dost 1 dost 2 ko deta hai, to dost 2 ko 3 ko dena hoga (1 ko dene se dost 3 ke paas sirf khud bachta), aur dost 3 1 ko deta hai: `2 3 1`. Agar dost 1 dost 3 ko deta hai, to 2 1 ko deta hai aur 3 2 ko: `3 1 2`. To 2 ways hain.

## Samasya samjho

Turant code par mat koodo. Ye revision ki samasya hai, to pehle limits padho aur poochho ki wo kis tool ki taraf ishaara karti hain. `n ≤ 8` bahut chhota hai, aur ek way ek **arrangement** hai: har dost receiver ke roop me theek ek baar aata hai. Ye `used` array ke saath **permutations** ka ishaara hai. Dono niyam receiver **rakhte waqt** jaanche jaate hain, to buri branches jaldi marti hain: ye **pruning** hai.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen sawaal sab kuch tay karte hain: "kya roommate ka rishta hamesha dono taraf hai?", "jab koi way na ho to kya print karein?" aur "yahan dictionary order ka theek matlab kya hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Ek way har dost ko **ek receiver** deta hai, aur har dost **ek baar** receiver hai. To way `1` se `n` ka ek **permutation** hai.
- **`p_i != i`**: koi khud ko nahi deta.
- **`p_i != roommate(i)`**: koi apne roommate ko nahi deta. Akele rehne wale dost ka roommate `0` hai, jo kisi se mel nahi khaata.
- Hum **pehle ginti** print karte hain, phir ways **dictionary order** me.
- Agar koi way nahi, to **sirf `0`** print karte hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
void giveFrom(int i) {
    // all friends have chosen: record p[1..n]
    // for v = 1 to n:
    //     skip v if it is taken, or v == i, or v == roommate of i
    //     choose v for friend i, mark it taken
    //     giveFrom(i + 1)
    //     unmark v
}
```

Har line abhi nahi pata. Par shape pata hai: **choose, explore, unchoose**, aur niyam chunne ke pal par jaanche jaate hain.

### Input ke baare me sawaal

- `n` kitna bada hai? **Zyada se zyada 8.**
- Kya `n` 1 ho sakta hai? **Haan.** Ek dost ko kisi aur ko dena hai, aur koi hai hi nahi. Jawab `0` hai.
- Kya roommate ka rishta dono taraf hai? **Haan.** Agar 3 5 ka naam leta hai, to 5 3 ka naam leta hai.
- Kya kisi dost ka roommate na ho sakta hai? **Haan**, `0` likha jaata hai.

### Output ke baare me sawaal

- Zyada se zyada kitne ways? `n = 8` aur bina roommates ke, **14833**. Har way 15 characters plus newline hai, to output lagbhag 240 KB hai.
- Kaun sa kram? Lists `p_1 … p_n` ka **dictionary order**.
- Agar koi way nahi to? **`0` print karo** aur kuch nahi.

> **Note:** Output ka size limit tay karta hai. `n = 9` par 133496 ways hote, 2 MB se zyada output. Isiliye `n` 8 par rukta hai. Jab samasya har jawab print karne ko kahe, to hamesha jaancho ki kitne jawab ho sakte hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 3, no roommates   ->  2 ways: 2 3 1, 3 1 2
```

**Kyun ye example?** Ye pehla sample hai. Dead end dekho: agar dost 1 2 ko deta hai aur dost 2 1 ko, to dost 3 ke paas sirf dost 3 bachta hai, jo mana hai. Search ko peeche hatna padta hai.

```text
n = 4, roommates 1-2   ->  4 ways: 3 4 1 2, 3 4 2 1, 4 3 1 2, 4 3 2 1
```

**Kyun ye example?** Ye doosra sample hai, aur dikhata hai ki roommate niyam asli kaam karta hai. Iske bina 4 doston ke 9 ways hote. Iske saath dost 1 aur 2 dono ko `{3, 4}` ko dena hai.

```text
n = 2, roommates 1-2   ->  0
```

**Kyun ye example?** Dost 1 1 ko (khud) ya 2 ko (roommate) nahi de sakta. Koi nahi bachta. Jawab `0` hai aur kuch aur print nahi hota. Ye ye bhi dikhata hai ki search base case tak pahunche bina khatam ho sakti hai.

Kuch observations:

- Way **dost by dost** banta hai: pehle `p_1` chuno, phir `p_2`, aur aage. Har chunaav recursion tree ka ek level hai.
- Agar har level par receivers **badhte kram** me aazmayein, to ways apne aap **dictionary order** me nikalte hain. Pehla level `p_1` tay karta hai, to chhote `p_1` wale saare ways pehle aate hain, aur unke andar doosra level yahi karta hai.
- Jo receiver **pehle se liya** gaya wo dobara use nahi ho sakta. `used` array iska jawab `O(1)` me deta hai.
- Dono niyam sirf `i` aur `v` par nirbhar hain. To unhe gehre jaane se **pehle** jaancha ja sakta hai, jo poore subtrees kaat deta hai.

### Brute force

Sabse seedha idea: `1` se `n` ka har permutation banao, aur wo rakho jo dono niyam maante hain.

```python
from itertools import permutations
ways = []
for perm in permutations(range(1, n + 1)):
    if all(perm[i - 1] != i and perm[i - 1] != room[i] for i in range(1, n + 1)):
        ways.append(perm)
```

`itertools.permutations` sorted input par kram dictionary order me deta hai, to rakhe gaye ways bhi sahi kram me hain. Ye sahi aur chhota hai. Par ye saare `n!` kram banata hai, `n = 8` ke liye `40320`, aur har ek ko end me jaanchta hai. Jo kram dost 1 par hi niyam todta hai, use bhi phenkne se pehle end tak, 7 aur jagah, banaya jaata hai.

### Optimal

Chalo way ko **jagah by jagah** banate hain aur niyam **rakhte waqt** jaanchte hain. Ye chapter 3 ka permutation template hai, plus ek niyam check.

`giveFrom(i)` maanta hai ki dost `1` se `i − 1` ke receivers pehle se hain, `used` me nishaan ke saath. `giveFrom(i + 1)` par bharosa karo ki wo maujooda chunaavon ko poora karne wale har way ki list banayega:

- **Base case:** `i > n`. Sab chun chuke, to `p[1..n]` ek sahi way hai. Use record karo.
- **Warna:** `v` ke liye `1` se `n` tak:
  - `v` chhodo agar `used[v]`, ya `v == i`, ya `v == roommate[i]`;
  - **choose:** `p[i] = v`, `used[v] = true`;
  - **explore:** `giveFrom(i + 1)`;
  - **unchoose:** `used[v] = false`.

```python
def give_from(i):
    if i > n:
        ways.append(" ".join(map(str, p[1:])))
        return
    for v in range(1, n + 1):
        if used[v] or v == i or v == room[i]:
            continue
        p[i] = v
        used[v] = True
        give_from(i + 1)
        used[v] = False
```

Har way theek ek baar kyun milta hai? Ek way ek list `p_1 … p_n` hai. Search use level 1 par `p_1`, level 2 par `p_2`, aur aage chun kar pahunchti hai. Har chunaav allowed hai: `p_i` liya hua nahi (permutation me dohraav nahi), `i` nahi, roommate nahi. To raasta maujood hai. Aur raasta sirf ek hai, kyunki har level ek value tay karta hai. Sirf sahi ways kyun? Rakhi gayi har value dono niyam aur `used` check paar kar chuki, to base case wali list aisa permutation hai jo dono niyam maanta hai.

Undo me `p[i] = 0` kyun nahi chahiye? Kyunki `p[i]` padhe jaane se pehle hamesha dobara likha jaata hai: agla loop chakkar naya `v` likhta hai, aur gehri call sirf `p[1..i]` padhti hai jab wo set ho chuke hon. `used` ka nishaan, doosri taraf, doosri branches **padhti** hain, to use undo **karna hi** hai.

Ab pehle sample ka recursion tree banate hain, `n = 3`, bina roommates. Har line ek call hai, ab tak ke chunaavon ke saath:

```text
giveFrom(1)                     p = _ _ _
  1 -> 2: giveFrom(2)           p = 2 _ _
    2 -> 1: giveFrom(3)         p = 2 1 _    3 is self, 1 and 2 taken: dead end
    2 -> 3: giveFrom(3)         p = 2 3 _
      3 -> 1: giveFrom(4)       p = 2 3 1    base case: record "2 3 1"
  1 -> 3: giveFrom(2)           p = 3 _ _
    2 -> 1: giveFrom(3)         p = 3 1 _
      3 -> 2: giveFrom(4)       p = 3 1 2    base case: record "3 1 2"
```

8 calls, 2 ways. Dost 1 kabhi 1 nahi aazmata (khud). Dost 2 kabhi 2 nahi aazmata. `p = 3 _ _` ke andar dost 2 3 ko chhodta hai kyunki wo liya ja chuka hai. Ye rahe pehle way tak ke stack frames, neeche wale frame se upar wale tak:

```text
step 1  [gf(1)]                          choose 1 -> 2, used = {2}
step 2  [gf(1), gf(2)]                   choose 2 -> 1, used = {1, 2}
step 3  [gf(1), gf(2), gf(3)]            no receiver fits: return
step 4  [gf(1), gf(2)]                   undo 2 -> 1, choose 2 -> 3, used = {2, 3}
step 5  [gf(1), gf(2), gf(3)]            choose 3 -> 1, used = {1, 2, 3}
step 6  [gf(1), gf(2), gf(3), gf(4)]     base case: record "2 3 1"
```

Step 4 backtracking ka dil hai: dost 2 ka frame naya chunaav karne se pehle purana chunaav **undo** karta hai. Us undo ke bina dost 1 hamesha ke liye liya hua lagta.

Chalo doosre sample ka bhi hand run karte hain, `n = 4` jahan dost 1 aur 2 roommates hain. Har dost ke liye hum likhte hain ki loop kaun se receivers aazmata hai aur har ek kyun chhoda ya liya gaya, pehle way tak ke raaste par:

```text
friend  tries                                   takes   p so far
1       1 self, 2 roommate, 3 ok                3       3 _ _ _
2       1 roommate, 2 self, 3 taken, 4 ok       4       3 4 _ _
3       1 ok                                    1       3 4 1 _
4       1 taken, 2 ok                           2       3 4 1 2   record
```

`3 4 1 2` record karne ke baad dost 4 ka frame aur kuch nahi paata (3 liya hua, 4 khud) aur lautta hai. Dost 3 1 ko undo karke 2 aazmata hai, jisse `3 4 2 1` milta hai. Phir dost 2 ke paas kuch nahi bachta, dost 1 3 ko undo karke 4 aazmata hai, aur wahi do ant aate hain: `4 3 1 2` aur `4 3 2 1`. Chaaron ways bina kisi sorting ke dictionary order me nikalte hain.

Ek chhoti design baat hai. Output ko **ginti pehle** chahiye, par ginti hume search ke baad hi pata chalti hai. To hum ways ko ek list (ya string builder) me rakhte hain aur pehle ginti, phir list print karte hain. Doosra tareeka hai search do baar chalana, ek baar ginne ke liye aur ek baar print ke liye, par 240 KB rakhna sasta aur aasaan hai.

Jaldi jaanchne se kitna bachta hai? `n = 8` aur bina roommates ke, brute force saare `40320` kram banata hai. Hamari search kul **45741 calls** karti hai, har adhoore way ko gin kar, aur 14833 ways paati hai. Chaar roommate jodon ke saath ye 4752 ways ke liye 17005 calls karti hai. Jo search end tak kuch na jaanche wo 109601 calls karegi, har adhoore kram ke liye ek. Dono taraf chhote numbers hain, kyunki `n ≤ 8`, par chunne ke pal par jaanchne ki aadat hi is chapter ki badi puzzles ko mumkin banati hai.

> **Note:** time = calls × har call ka kaam. Har call `n` receivers par loop chalati hai, aur har record kiya way likhne me `O(n)` lagta hai. To kaam lagbhag `O(calls · n)` hai, yahan kuch laakh steps. Output khud, 14833 lines tak, sabse bada hissa hai.

Ab galat mod. Chaar hain, aur har ek aisi galti hai jo learners sach me karte hain.

**Galat mod 1: roommate bhoolna.** Koi niyam ke roop me sirf `v == i` likhta hai. Code phir bhi chalta hai aur saaf ways print karta hai, par unme se kuch me koi dost apne roommate ko deta hai. Doosra sample ise pakadta hai: ye 4 ki jagah 9 ways print karta hai. **Seekh: code se pehle statement ka har niyam list karo aur us line par ungli rakho jo har ek ko jaanchti hai.**

**Galat mod 2: swap tareeka.** Permutations banane ka ek aam tareeka hai `p[i]` ko har baad wali jagah se swap karke recurse karna. Ye har permutation ek baar banata hai. Par swap ke baad bacha hissa sorted nahi rehta, to `n ≥ 4` hote hi output ka kram dictionary order **nahi** hai: bina roommates ke 4 doston ke liye ye `4 3 2 1` ko `4 3 1 2` se pehle print karta hai, aur `4 1 2 3` sabse aakhir me, jabki dictionary order teeno me `4 1 2 3` ko pehle rakhta hai. **Seekh: dictionary order ke liye agli value `used` array ke saath chhote se bade chuno, aur bache hisse ko kabhi re-order mat karo.**

**Galat mod 3: undo nahi.** Koi `used[v] = true` set karta hai aur call ke baad `used[v] = false` bhool jaata hai. Tab har dost jo kabhi receiver bana "liya hua" hi rehta hai, search peeche hatne ke baad bhi, aur baad ki lagbhag har branch khaali hai. `n = 3` ke liye `2 1 _` ke neeche ka dead end hi 1 aur 2 ko hamesha ke liye nishaan laga deta hai, to search kuch nahi paati aur sirf `0` print karti hai. **Seekh: call se pehle kiya har badlaav call ke baad undo hota hai. Undo wali line badlaav wali line ke saath hi likho.**

**Galat mod 4: aakhri dost nahi jaancha.** Brute force jaise filter me koi check ko `for i in range(1, n)` likhta hai, jo `n − 1` par rukta hai. Tab dost `n` khud ko de sakta hai. `n = 3` ke liye ye `2 1 3` bhi rakh leta hai, galti se: dost 3 khud ko deta hai. **Seekh: loop ki seemayein aakhri element par jaancho. Python me "1 se n" matlab `range(1, n + 1)`.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya receivers **badhte** kram me aazmaye? Haan, `v = 1` se `n`.
- Kya **liye hue**, **khud** aur **roommate** chhode? Haan, teeno ek condition me.
- Kya `0` roommate nuksaan-rahit hai? Haan, koi dost `0` numbered nahi.
- Kya har `used[v] = true` call ke baad **undo** hota hai? Haan.
- Kya **ginti pehle** print hoti hai? Haan, ways ikatthe hote hain, phir ginti ke baad print.
- Koi way na ho to kya **sirf `0`** print hota hai? Haan, list khaali hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain. `2 1 _` ke neeche dead end, undo, aur record hone wale do ways dekho.

[[visual:hostel-gift-dry-run]]

### Time complexity kya hai?

Search har adhoore way ke liye zyada se zyada ek call karti hai, `n = 8` ke liye zyada se zyada `1 + 8 + 8·7 + … + 8! = 109601` calls, aur asal me niyamon ki wajah se bahut kam. Har call `O(n)` kaam karti hai. To worst case me Time complexity `O(n · n!)` hai, jo waise bhi output ka size hai. Brute force bhi `O(n · n!)` hai, par wo hamesha poora kaam karta hai.

### Space complexity kya hai?

Recursion `n + 1` frames gehri hai, aur `p` aur `used` `O(n)` lete hain. Print ke liye ways rakhna `O(n · ways)` leta hai, zyada se zyada lagbhag 240 KB, output jitna hi.

### Dilchasp observations

- Bina kisi roommate ke, way ek **derangement** hai: aisa permutation jo har element ko hilaata hai. Unki ginti `n = 1` se `8` ke liye `0, 1, 2, 9, 44, 265, 1854, 14833` hai. Har ek `n! / e` ke kareeb hai, to saare kramon ka lagbhag ek tihaai bachta hai.
- Roommates sirf ways hataate hain. `n = 8` par chaar jodon ke saath 4752 ways hain, 14833 ka lagbhag ek tihaai.
- Is samasya ke niyam sirf dost `i` aur receiver `v` ko dekhte hain. Agar koi niyam ek saath do receivers dekhta, jaise "bagal wale dost aapas me gift adal-badal nahi kar sakte", to check ko pehle ke doston ka `p` bhi chahiye hota. Template wahi rehta hai: chunne ke pal par jaancho.
- Ek aur samajhdar prune mumkin hai: agar bina receiver wale kisi dost ke liye koi allowed receiver nahi bacha, to ruk jao. `n ≤ 8` ke liye iski zaroorat nahi.

### Khud kaise test karein

1 se 8 tak har `n` aur bahut si roommate jodiyon ke liye brute force se milao. Ginti wali line **aur** lines ka kram dono jaancho: swap tareeke wale solution ki ginti sahi aur kram galat hota hai. Bina roommates ke `n = 4` ke liye tumhe `2 1 4 3` se shuru hone wale 9 ways milne chahiye. `n = 1` aur jode wala `n = 2` bhi jaancho: jawab akela `0` hai.

### Aam galtiyan

- Sirf "khud ko nahi" jaanchna aur roommate bhoolna.
- Swap karke permutations banana, jo dictionary order tod deta hai.
- Receiver par used ka nishaan lagana aur kabhi na hataana.
- Loop ki seema jo aakhri dost chhod de.
- Koi way na ho to `0` ki jagah kuch bhi print na karna.

### Hamare tests kaun se edge cases jaanchte hain

`n = 1`, jawab `0`; jode ke saath aur bina `n = 2`; 3 se 8 tak har `n` bina roommates ke (derangements); `n = 8` par chaar roommate jode; shuru, beech aur ant me ek joda; odd `n` jisme koi akela rehta hai; aur sabse bada output, 14833 ways.

### Interview follow-ups

- "Sirf ways gino, `n ≤ 20`." Tab list banana bahut dheema hai. Inclusion aur exclusion se gino, ya is DP se ki kaun se receivers use hue (`2^20` states ka bitmask).
- "Dictionary order me sirf `k`-va way print karo." Har pehle chunaav ke neeche ways gino aur poore blocks chhod do, jaise chapter 3 ki `k`-ve arrangement wali samasya me.
- "Har dost us dost ko bhi nahi de sakta jisne use diya." Ye ek saath do jagahon par niyam hai: jab dost `i` `v` chunta hai aur `v < i`, to jaancho ki `p_v != i`.

**Seekh: kisi niyam ke saath arrangements ki list banane ke liye, unhe badhte kram me jagah by jagah banao, chunne ke pal par niyam jaancho, aur wapas aate waqt har chunaav undo karo. Tumhare loop ka kram hi tumhare output ka kram hai.**
