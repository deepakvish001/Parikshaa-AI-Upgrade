## Samasya

**Har employee ka ek boss hai, ya `0` agar wo top boss hai. Top boss level 1 par hai, baaki sab apne boss se ek level neeche. Har level print karo, aur phir sabse bada level. Ise ek function `levelOf(i)` se likho.**

```text
Input          Output
5              3 1 2 3 1
3 0 2 3 0      3
```

Employees 2 aur 5 top boss hain, to wo level 1 par hain. Employee 3, 2 ke neeche kaam karta hai, to 3 level 2 par hai. Employees 1 aur 4 dono 3 ke neeche kaam karte hain, to wo level 3 par hain. Sabse bada level 3 hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan jo sawaal jawab badalte hain wo ye hain: "kya boss ki id badi ho sakti hai?", "kya ek se zyada top boss ho sakte hain?" aur "ek chain kitni lambi ho sakti hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Employees ki ids `1` se `n` tak hain. Input **har employee `i` ke liye `boss[i]`** deta hai, id ke kram me.
- `boss[i] = 0` ka matlab employee `i` ek **top boss** hai. **Kai** top boss ho sakte hain.
- Top boss ka level **1** hai, 0 nahi. Ye zaroori hai.
- Baaki kisi ka bhi level **1 + unke boss ka level** hai.
- Hum **do lines** print karte hain: saare levels id ke kram me, phir **sabse bada level**.
- Likhna hai function **`levelOf(i)`**, aur ise likhne ka seedha tareeka `boss[i]` par khud ko bulata hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int levelOf(int i) {
    // base case: i is a top boss, level 1
    // otherwise: the level of boss[i], plus 1
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek employee leta hai, ek number lautata hai, aur wahi sawaal boss ke baare me poochta hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**: ek employee, jo top boss hi hoga.
- `n` kitna bada hai? **10^5 tak.**
- Kya boss ki id employee se badi ho sakti hai? **Haan.** Sample me employee 1, employee 3 ke neeche kaam karta hai.
- Kya ek se zyada top boss ho sakte hain? **Haan.** Sample me 2 aur 5 dono top boss hain.
- Kya bosses ek cycle bana sakte hain, jaise 1, 2 ke neeche aur 2, 1 ke neeche? **Nahi**, statement iska vaada karta hai.

### Output ke baare me sawaal

- Sabse chhota level kya hai? **1**, ek top boss.
- Sabse bada level kya hai? **`n` tak**, jab sab ek hi chain me hon.
- Agar sab top boss hon? Har level **1** hai, aur doosri line **1** hai.

### Gehraai ke baare me sawaal

- Bosses ki ek chain kitni lambi ho sakti hai? **Saare 10^5 employees.** Jaise, 1 top boss hai, 2, 1 ke neeche, 3, 2 ke neeche, aur aise hi aage.
- Us chain par recursion kitni gehri jaati hai? **10^5 calls**: `levelOf(n)` `levelOf(n - 1)` ka intezaar karta hai, wo `levelOf(n - 2)` ka, aur aise hi top boss tak.

> **Note:** Is samasya me ek me do sabak hain. Pehla **time** ke baare me hai: ek sahi recursion bhi bahut dheemi ho sakti hai agar wo ek hi kaam baar-baar kare. Doosra **space** ke baare me hai: ek sahi recursion bhi crash ho sakti hai agar wo stack ki seema se zyada gehri jaaye. Hum dono se milenge, aur dono ko theek karenge.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1
0              ->   1
                    1
```

**Kyun ye example?** Ye sabse chhota input hai. Ek employee, ek top boss, level 1 par. Ye hume base case batata hai: jab `boss[i] == 0` ho, to `levelOf(i)` 1 hai.

```text
5
3 0 2 3 0      ->   3 1 2 3 1
                    3
```

**Kyun ye example?** Ye pehla sample hai. Isme do top boss hain, ek boss jiski id badi hai (employee 1, 3 ke neeche hai), aur do employees jo ek boss **share** karte hain (1 aur 4 dono 3 ke neeche hain). Share kiye gaye bosses hi wo jagah hain jahan dohraaya hua kaam chhupa hota hai.

```text
6
2 3 4 5 6 0    ->   6 5 4 3 2 1
                    6
```

**Kyun ye example?** Har boss ki id badi hai: 1, 2 ke neeche, 2, 3 ke neeche, aise hi 6 tak, jo top boss hai. Ye ek chain us har idea ko tod deti hai ki "id ke kram me employee tak pahunchte hi boss ka kaam ho chuka hoga".

Haath se chalane ke liye hum pehla sample lenge: ye itna chhota hai ki dimaag me aa jaaye, aur isme har dilchasp case hai.

Kuch observations:

- `i` ka level sirf `boss[i]` ke level par tika hai. Ye usi tarah ka ek chhota sawaal hai: recursion ke liye ekdum sahi.
- Boss-dar-boss chalna hamesha ek top boss par khatam hota hai, kyunki koi cycle nahi hai. To recursion hamesha base case tak pahunchti hai.
- Kai employees ek hi boss, aur unke upar ki ek hi chain, share kar sakte hain. Agar har ek apne aap chain chadhe, to wahi chadhaai kai baar hoti hai.
- `i` ka jawab ek baar pata chalne ke baad kabhi nahi badalta. To hum use **likh kar rakh** sakte hain aur phir se use kar sakte hain.

### Brute force

Chalo employee 1 se shuru karte hain aur bas chadhte hain. Employee 1 ka boss 3 hai; ye ek step. Employee 3 ka boss 2 hai; do steps. Employee 2 ka boss 0 hai; employee 2 top boss hai, to hum rukte hain. Hum 1, 3 aur 2 se guzre: teen log, to 1 ka level 3 hai.

Phir employee 2: boss 0, ek insaan, level 1. Employee 3: 3, 2, level 2. Employee 4: 4, 3, 2, level 3. Employee 5: level 1. Ye expected output `3 1 2 3 1` se milta hai, aur sabse bada 3 hai.

Code me chadhaai ek loop hai jo guzre hue logon ko ginta hai:

```python
for i in range(1, n + 1):
    count = 0
    x = i
    while x != 0:
        count += 1
        x = boss[x]
    levels.append(count)
```

Ye sahi hai. Par kitna samay leta hai? Har employee ke liye loop har level par ek baar chalta hai: employee `i` ki keemat `level(i)` steps hai. Sample par ye 3 + 1 + 2 + 3 + 1 = 10 steps hain. Theek hai.

Ab sabse bura input lo: `n = 100000` employees ki ek chain. Level `k` wala insaan `k` steps chadhta hai, to kul 1 + 2 + ... + 100000 = 100000 · 100001 / 2 = 5000050000 steps. Ye lagbhag **5 · 10^9** hai, ek second ke liye bahut zyada. Brute force `O(n · d)` hai, jahan `d` sabse lambi chain ki lambai hai, aur chain par `d = n`, to ye `O(n^2)` hai.

Pehle ek galat raasta dekhna kaam ka hai: "chalo chalaak bante hain aur id ke kram me ek pass lagate hain".

```python
for i in range(1, n + 1):
    level[i] = 1 if boss[i] == 0 else level[boss[i]] + 1
```

Ye `O(n)` hai aur ekdum sahi lagta hai. Input `2 3 4 5 6 0` par ye `1 1 1 1 1 1` print karta hai: jab hum employee 1 par pahunchte hain, 2 ka level abhi 0 hai (abhi bana nahi), to 1 ko 0 + 1 = 1 milta hai. **Seekh: id ke kram me ek pass tabhi chalta hai jab har boss employee se pehle aaye. Yahan statement kehta hai ki boss ki id badi ho sakti hai, to kaam ka kram bosses ke peeche chalna chahiye, ids ke nahi.** Recursion bilkul yahi karti hai: wo pehle boss ke paas jaati hai, uski id kuch bhi ho.

To chalo **leap of faith** ke saath recursion likhte hain. Maan lo `levelOf(boss[i])` boss ka sahi level pehle se lautata hai. Tab `i` ka level wo plus 1 hai. Hum poori chain dimaag me trace nahi karte; chhoti call par bharosa karte hain aur bas jodte hain.

- **Base case:** `boss[i] == 0`. `1` lautao.
- **Recursive case:** `levelOf(boss[i]) + 1` lautao.

```cpp
int levelOf(int i) {
    if (boss[i] == 0) return 1;
    return levelOf(boss[i]) + 1;
}
```

Ye sahi hai. Par ye phir se brute force hi hai, bas recursion me likha hua: ye har employee ke liye poori chain chadhta hai. Chalo pehle sample par calls ginte hain. `levelOf(1)` `levelOf(3)` ko bulata hai, jo `levelOf(2)` ko bulata hai: 3 calls. `levelOf(2)` 1 call hai. `levelOf(3)` 2 calls hai: wo **phir se** 2 tak chadhta hai. `levelOf(4)` 3 calls hai: wo 3 aur 2 **phir se** chadhta hai. `levelOf(5)` 1 call hai. Kul 3 + 1 + 2 + 3 + 1 = 10 calls, loop ke wahi 10 steps. Doosre sample par, 6 ki ek chain, ye 1 + 5 + 2 + 4 + 6 + 3 = 21 calls hain. 100000 ki chain par phir se 5000050000 calls.

> **Note:** Time = (calls ki ginti) × (har call ka kaam). Yahan har call ka kaam chhota hai, `O(1)`. Dikkat calls ki ginti me hai: har employee ki chadhaai un chadhaaiyon ko dohraati hai jo pehle ho chuki hain.

### Optimal

Ilaaj ek array hai. Jab hume `i` ka level milta hai, hum use `level[i]` me **store** karte hain. Agli baar jab koi bhi `levelOf(i)` poochhe, hum bina chadhe turant `level[i]` lautate hain. Shuru me sabke liye `level[i] = 0` rakhte hain, jiska matlab "abhi nahi pata" (asli level kabhi 0 nahi hota, sabse chhota 1 hai).

- **Pehle se pata:** `level[i] != 0`. `level[i]` lautao.
- **Base case:** `boss[i] == 0`. `level[i] = 1` store karo aur lautao.
- **Recursive case:** `up = levelOf(boss[i])`. `level[i] = up + 1` store karo aur lautao.

```cpp
int levelOf(int i) {
    if (level[i] != 0) return level[i];
    if (boss[i] == 0) {
        level[i] = 1;
        return level[i];
    }
    int up = levelOf(boss[i]);
    level[i] = up + 1;
    return level[i];
}
```

Ye ek bahut seedha idea hai: **wapas lautate hue array bharo**. Har frame, wapas jaate waqt, apna jawab array me likh deta hai, taaki usi insaan ke baare me baad ke sawaal muft ho jaayein.

Chalo ise pehle sample `boss = [-, 3, 0, 2, 3, 0]` par haath se chalate hain, aur stack frames ek-ek kadam list karte hain. `main` employees 1 se 5 kram se poochta hai.

```text
main asks levelOf(1)
  levelOf(1): level[1] unknown, boss is 3, so it waits for levelOf(3)
    levelOf(3): level[3] unknown, boss is 2, so it waits for levelOf(2)
      levelOf(2): boss is 0, base case: level[2] = 1, returns 1
    levelOf(3): up = 1, level[3] = 1 + 1 = 2, returns 2
  levelOf(1): up = 2, level[1] = 2 + 1 = 3, returns 3
main asks levelOf(2): level[2] = 1 is stored, returns 1 at once
main asks levelOf(3): level[3] = 2 is stored, returns 2 at once
main asks levelOf(4)
  levelOf(4): level[4] unknown, boss is 3, so it waits for levelOf(3)
    levelOf(3): level[3] = 2 is stored, returns 2 at once
  levelOf(4): up = 2, level[4] = 2 + 1 = 3, returns 3
main asks levelOf(5)
  levelOf(5): boss is 0, base case: level[5] = 1, returns 1
```

Sabse gehra pal wo hai jab teen frames ek saath khule hain: `levelOf(1)`, `levelOf(3)` aur `levelOf(2)`. Print hue levels `3 1 2 3 1` hain, aur sabse bada 3 hai.

Calls gino: employee 1 ke liye 3, phir 1, 1, 2 aur 1. Ye 10 ki jagah 8 calls hain. Is chhote sample par bachat thodi hai. Chain par yahi sab kuch hai.

**Ab ye `O(n)` kyun hai?** Dekho ek call kya kar sakti hai. Ya to use `level[i]` pehle se stored milta hai aur wo turant lautati hai, ya wo `i` ki **pehli** call hai: wo `level[i]` bharti hai, aur ye har employee ke liye sirf ek baar ho sakta hai, kyunki uske baad `level[i]` stored hai. To kul milaakar zyada se zyada `n` "pehli" calls hain. Baaki har call turant lautati hai, aur aisi har call ya to `main` ne ki (zyada se zyada `n` baar) ya kisi "pehli" call ne (har ek zyada se zyada ek child call karti hai, to zyada se zyada `n` baar). Kul zyada se zyada `3n` calls, har ek `O(1)` kaam. To time `O(n)` hai, company ki shakal kuch bhi ho: chain, star, broom ya forest.

100000 ki ek chain par, pehli call `levelOf(1)` shayad poori chain chadhe aur apne upar sabko bhar de. Uske baad har doosra employee ya to turant lautata hai ya sirf wo hissa chadhta hai jo abhi bhi nahi pata. 5000050000 calls ki jagah hum 300000 se kam calls karte hain.

> **Note:** "Pehli baar jawab store karo, agli baar wahi lautao" ka ek naam hai jo tum baad me seekhoge, par ise use karne ke liye naam ki zaroorat nahi. Bas ek niyam: `level[i]` use **dhoondhne ke baad** store karo, lautane se theek pehle. Nikalne se pehle likhi gayi value ko koi aur aise padh lega jaise wo pakki ho.

Ek aur jaal hai, sabse chhota: top boss ka level. "Top boss ke upar koi nahi, to unka level 0" sunne me seedha lagta hai. Par statement **1** kehta hai. 0 ke saath har level ek kam aata hai. Base case ki value hamesha statement se lo, apne andaaze se nahi.

### Stack kitna gehra ja sakta hai?

Hamari recursion ab tez hai. Par 100000 logon ki ek chain par `levelOf(1)` (agar 1 sabse neeche hai) apne boss ka intezaar karta hai, jo apne boss ka, aur aise hi: **100000 frames** ek saath khule hote hain. Har khula frame **call stack** par kuch memory leta hai: uska argument `i`, uska local `up`, aur wapas jaane ki jagah. Call stack ka size tay hota hai, program shuru hone se pehle. Agar frames nahi samaate, program crash hota hai: C aur C++ me segmentation fault, Java me `StackOverflowError`, Python me `RecursionError`, aur JavaScript me `RangeError`.

Har language me stack kitna bada hai?

- Hamare runner par aur zyaadatar judges par **C++** ka stack **8 MB** hai. Hamare chhote `levelOf` ka ek frame kuch dozen bytes leta hai, to 100000 frames kuch MB lete hain. Ye samaa jaata hai. Humne C++ reference ko `ulimit -s 8192` (8 MB) ke saath 100000 ki chain par jaancha. Achha niyam: C++ me lagbhag **10^5 chhote frames** aa jaate hain, par isse bahut zyada ka plan kabhi mat karo.
- Kai judges par **Java** `main` ko chhote stack ke saath shuru karta hai, hamare jaise sirf lagbhag **10^4** frames ki jagah. Hamara apna runner Java ko bada stack deta hai, par doosre judges par is par bharosa mat karo.
- **Python** default me **1000** calls par ruk jaata hai. Tum `sys.setrecursionlimit` se seema badha sakte ho, par frames ko phir bhi asli memory chahiye, aur bahut gehri Python recursion poore program ko crash kar sakti hai.
- **JavaScript** (Node) default me lagbhag **10^4** frames par ruk jaata hai.

To bahar nikalne ke do raaste hain: **recursion ko bada stack do** (Java ka thread), ya **recursion karo hi mat** (apne stack wala loop). Hum dono dekhenge.

### Java thread, shabd-dar-shabd

Java me stack ka size har **thread** ke liye chuna jaata hai. Jo thread `main` chalata hai use default size milta hai. Par hum ek **naya** thread shuru kar sakte hain aur uska stack size khud chun sakte hain. Wo ye line hai:

```java
Thread t = new Thread(null, () -> solve(), "main", 1 << 27);
t.start();
t.join();
```

Chalo ise shabd-dar-shabd padhte hain.

- `Thread t =`: hum ek variable `t` banate hain jo ek thread rakhta hai. Thread program ke andar kaam ki ek alag line hai, **apne khud ke call stack** ke saath.
- `new Thread(...)`: hum thread object banate hain. Banane se abhi kuch nahi chalta.
- `null`: pehla argument **thread group** hai, threads ko parivaar me rakhne ka ek tareeka. `null` ka matlab "wahi group jo ise banane wale thread ka hai". Hume groups nahi chahiye, to `null` theek hai.
- `() -> solve()`: doosra argument hai **thread kya chalayega**. `() -> solve()` ek lambda hai: bina arguments ka ek chhota function jiski body hamara `solve()` bulati hai. Saara asli kaam (padhna, `levelOf`, print karna) `solve()` ke andar hai.
- `"main"`: teesra argument thread ka **naam** hai. Ye bas ek label hai; error messages me dikhta hai. Ise `"main"` kehne se wo messages normal dikhte hain.
- `1 << 27`: chautha argument **bytes me stack size** hai. `1 << 27` matlab 1 ko 27 baar left shift, yaani 2^27 = 134217728 bytes, yaani **128 MB**. `levelOf` ke 100000 frames ke liye ye kaafi se zyada hai. (JVM ise ek darkhwaast maanta hai, par judges ke aam JVMs ise maante hain.)
- `t.start()`: ye naye thread ko **shuru** karta hai. Ab `solve()` naye bade stack par chalne lagta hai.
- `t.join()`: `main` thread yahan tab tak **intezaar** karta hai jab tak naya thread khatam na ho. `join()` ke bina `main` pehle khatam ho sakta hai, aur program output print hone se pehle khatam ho sakta hai.

Do chhoti baatein. Pehli, `t.start()` ki jagah `t.run()` mat bulao: `run()` `solve()` ko **isi** thread par, chhote stack ke saath, bulata hai, aur kuch faayda nahi hota. Doosri, lambda `IOException` jaisa checked exception nahi phenk sakta, to `solve()` ke andar hum use pakadte hain aur `UncheckedIOException` me lapet dete hain. Aur kyunki `join()` `InterruptedException` phenk sakta hai, `main` kehta hai `throws InterruptedException`.

Is line ke saath Java reference wahi recursive `levelOf` hai jo C++ wala. Sirf `main` badla.

### Iterative rewrite

Python, C aur JavaScript doosra raasta lete hain: koi gehri recursion nahi. Chalo dekhte hain recursion asal me kya karti hai, aur wahi khud ek loop aur ek list se karte hain.

Haath wale run me `levelOf(1)` ke frames dekho. **Neeche** jaate hue har frame apne boss ka intezaar karta hai: 1, 3 ka intezaar karta hai, 3, 2 ka. Neeche jaana ek top boss par ya ek aise insaan par rukta hai jiska level pata hai. Phir **wapas** aate hue har frame 1 jodta hai aur apna level store karta hai: pehle 2, phir 3, phir 1. Wapas aane ka kram neeche jaane ke kram ka ulta hai.

To loop version ke do hisse hain:

1. **Chadho.** `x = i` se shuru karo. Jab tak `x` 0 nahi hai aur `level[x]` nahi pata, `x` ko ek list `path` par push karo aur `boss[x]` par jao. List `path` hamara apna call stack hai: isme wo "frames" hain jo intezaar kar rahe hain.
2. **Wapas aate hue bharo.** Rukne ki jagah ek shuruaati value deti hai: `known = 0` agar hum top boss ke upar chale gaye (`x == 0`), ya `known = level[x]` agar hum ek pata insaan par ruke. Phir `path` se log ek-ek karke pop karo. Har pop ek frame ka lautna hai: `known = known + 1`, `level[y] = known`.

```python
def level_of(i, boss, level):
    path = []
    x = i
    while x != 0 and level[x] == 0:
        path.append(x)
        x = boss[x]
    known = 0 if x == 0 else level[x]
    while path:
        y = path.pop()
        known = known + 1
        level[y] = known
    return level[i]
```

`x == 0` hone par shuruaati value `known = 0` dekho. Tab pehla pop hone wala insaan top boss hai, jise `0 + 1 = 1` milta hai, bilkul base case. To "top boss ke upar level 0" loop ke andar ek suvidha wala trick hai, jabki top boss khud level 1 hi hai.

Chalo ise sample ke employee 1 par chalate hain. Chadhaai: `path = [1]`, `x = 3`; `path = [1, 3]`, `x = 2`; `path = [1, 3, 2]`, `x = 0`. Top boss ke upar ruke: `known = 0`. 2 pop: `known = 1`, `level[2] = 1`. 3 pop: `known = 2`, `level[3] = 2`. 1 pop: `known = 3`, `level[1] = 3`. 3 lautao. Ye recursion wale wahi teen frames hain, usi kram me lautte hue.

Is rewrite me ek galat raasta dekhna kaam ka hai: "mere paas list hai, bas shuru se uspar loop chala deta hoon".

```python
for y in path:
    known = known + 1
    level[y] = known
```

Chain `2 3 0` par (1, 2 ke neeche, 2, 3 ke neeche), 1 se chadhaai `path = [1, 2, 3]` deti hai. Shuru se loop chalane par `level[1] = 1`, `level[2] = 2`, `level[3] = 3` milta hai: chain **ulti** nikalti hai. Sahi jawab `3 2 1` hai. **Seekh: jise tum pehle push karte ho wo sabse neeche wala hai, aur jise aakhir me push karte ho wo sabse upar wala. Stack unhe sabse upar wale ko pehle lautata hai, bilkul lautte frames ki tarah. Jab recursion ko loop me badlo, to "wapas aate hue" wala hissa ulte kram me hi chalna chahiye.**

Loop version `path` ke liye `O(d)` memory leta hai, bilkul jaise recursion ne `O(d)` frames liye. Par Python list ya C array normal memory me rehte hain, chhote call stack par nahi, to 100000 entries koi dikkat nahi.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya top boss ka level **1** hai? Haan: base case 1 store karta hai (loop me `known = 0` aur phir `+ 1`).
- Kya `level[]` me `0` ka matlab "abhi nahi pata" hai? Haan, aur asli level kabhi 0 nahi hota, to koi gadbad nahi.
- Kya `level[i]` milne ke **baad**, lautane se pehle, store hota hai? Haan.
- Kya kaam bosses ke peeche chalta hai, ids ke nahi? Haan: `levelOf` hamesha pehle boss se poochta hai.
- Kya har language me gehraai surakshit hai? C++ recursion 8 MB me aa jaati hai; Java `solve()` ko `1 << 27` byte stack wale thread me chalata hai; Python, C aur JavaScript loop lete hain.
- Kya hum **doosri line**, sabse bada level, print karte hain? Haan, print karte hue hum `deepest` rakhte hain.
- Kya output tez hai? Hum use ek string me (ya ek baar join hone wali list me) banaate hain aur aakhir me print karte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain. Neeche ke frames Python loop version se aate hain: list `path` call stack ka kaam karti hai, `base` line wahan hai jahan chadhaai rukti hai, aur `fill` line ek frame ka lautna aur apna level likhna hai.

[[visual:boss-chain-dry-run]]

### Time complexity kya hai?

Har employee ka level ek baar bharta hai, aur har call (ya loop version me chadhaai ka har step) ya to ek naya employee bharti hai ya turant rukti hai. To Time complexity `O(n)` hai. Levels store kiye bina ye `O(n · d)` hota, jo ek lambi chain par `O(n^2)` hai: `n = 100000` ke liye lagbhag 5000050000 steps.

### Space complexity kya hai?

Arrays `boss` aur `level` ke liye `O(n)`, plus call stack (ya `path` list) ke liye `O(d)`, jahan `d ≤ n` sabse lambi chain hai. Chain par ye 100000 frames hain, isiliye gehraai par dhyaan dena pada.

### Dilchasp observations

- Leap of faith ne hume do lines me sahi recursion di. Use **tez** banana aur **surakshit** banana do alag kadam the.
- `level[i]` store karne se ek hi chain ki kai chadhaaiyan ek ban jaati hain. Bachat share kiye gaye bosses se aati hai: star me zyada kuch nahi dohraata; chain ya broom me lagbhag sab kuch dohraata hai.
- Recursion aur loop wahi kaam usi kram me karte hain. Loop bas apna stack normal memory me rakhta hai, jahan 100000 entries sasti hain.
- Id ke kram me ek pass bhi `O(n)` hota, par sirf un inputs ke liye jahan har boss ki id chhoti ho. Recursion kisi bhi kram ke liye chalti hai kyunki wo pehle boss ke paas jaati hai.

### Aam galtiyan

- Top boss ko 1 ki jagah level 0 dena: har jawab ek kam.
- Id ke kram me ek pass `level[i] = level[boss[i]] + 1`: galat jab boss ki id badi ho.
- Levels store na karna: sahi, par ek lambi chain par lagbhag 5 · 10^9 calls, time limit exceeded.
- Loop version me `path` ko end se pop karne ki jagah shuru se bharna: chain ulti nikalti hai.
- Sabse bade level wali doosri line bhool jaana.
- Java me `main` ke apne stack par gehri recursion: chhote default stack wale judges par `StackOverflowError`. Python me 1000 calls se aage seedhi recursion: `RecursionError`.

### Hamare tests kaun se edge cases jaanchte hain

Ek employee; do employees dono id kram me; sab top boss; ek star jiska top boss pehli id par aur aakhri id par; ek broom (ek lambi chain jiske end par bahut log); chains jahan har boss ki id badi hai; odd aur even ids me buni do chains; shuffled ids me 100000 ki ek chain, sabse gehra case; bahut saari chhoti chains; aur bade random companies, ghane bhi aur lambe-patle bhi.

### Interview follow-ups

- "Agar cycles ho sakti to? Unhe pakdo." Do ki jagah teen states lo: nahi pata, **abhi ki chadhaai par**, aur ho gaya. Loop version me har insaan ko push karte waqt "chadhaai par" mark karo. Agar chadhaai kisi aise insaan tak pahunche jo "chadhaai par" hai, to tum gol ghoom gaye: ye ek cycle hai. Bharna khatam hone par logon ko ho gaya mark karo. Yahi idea recursion me bhi chalta hai: boss wali call se pehle `i` ko mark karo, aur agar kisi call ko apna insaan pehle se "chadhaai par" mile, to cycle batao.
- "Ek employee ke bosses ki poori chain print karo." `i` se chadho aur 0 tak har `x` print karo. Levels pata hon to chain me theek `level[i]` log hain.
- "Naye employees ek-ek karke judte hain, har ek kisi maujooda boss ke neeche." Tab turant `level[new] = level[boss] + 1`, kyunki boss pehle se pata hai.
- "Ise upar se neeche karo." Har boss ke seedhe reports ki list banao, phir har top boss se neeche chalo, har report ko uske boss ka level plus 1 do. Ye bhi `O(n)` hai, aur queue ke saath ise gehri recursion nahi chahiye.

**Reflection naye idea ko purane se jodta hai: bosses ki chadhaai wahi "chhoti call par bharosa" wali recursion hai jo pehle thi; har jawab ek baar store karna use tez banata hai, aur apne stack ki tarah use hui list use kisi bhi gehraai par surakshit banati hai.**
