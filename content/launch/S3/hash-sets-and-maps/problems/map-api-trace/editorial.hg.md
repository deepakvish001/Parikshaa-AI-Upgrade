## Samasya

**Ek register par `q` commands chalao jo item naamon ko packet counts se jodta hai: `set`, `get`, `del`, `inc` aur `size`. Har us command ka jawab print karo jo jawab deta hai.**

```
Input:
8
set chai 12
get chai
get samosa
inc samosa
inc chai
size
del vada
get samosa

Output:
12
MISSING
1
13
2
MISSING
1
```

`set chai 12` kuch print nahi karta. `get chai` 12 print karta hai. `samosa` register par nahi hai, to `get samosa` `MISSING` print karta hai. `inc samosa` samosa ko 0 packets ke saath rakhta hai aur 1 jodta hai, to 1 print karta hai. `inc chai` 13 print karta hai. Register par 2 items hain. `vada` kabhi tha hi nahi, to `del vada` `MISSING` print karta hai. Aakhir me samosa ke paas 1 packet hai.

## Samasya samjho

Turant code par mat koodo. Ye samasya map ke 5 basic operations ki drill hai. Logic simple hai. Jaal is detail me hain ki key **missing** ho to C++ aur Java kaise behave karte hain. To pehle har command ke baare me bilkul exact ho jaate hain.

- **`set k v`** value likhta hai. Agar `k` pehle se hai, to purani value badal jaati hai, usme joda nahi jaata. Ye kuch print nahi karta.
- **`get k`** sirf dekhta hai. Ye value print karta hai, ya `MISSING`. Ise `k` ko register par **nahi** rakhna chahiye.
- **`del k`** `k` ho to use hata kar `OK` print karta hai. Agar `k` nahi hai, to kuch nahi badalta aur `MISSING` print karta hai.
- **`inc k`** 1 jodta hai. Agar `k` missing hai, to pehle `k` ko 0 ke saath rakhta hai, to nayi value 1 hoti hai. Ye nayi value print karta hai.
- **`size`** print karta hai ki abhi register par kitne items hain.

To theek 2 commands key jod sakte hain: `set` aur `inc`. Theek 1 command key hatata hai: `del`. Baaki 2, `get` aur `size`, register kabhi nahi badalte.

Hal pata nahi, par dhaancha pata hai:

```
register = empty map
for each command: do it on the map, and if it answers, save the answer -> print all answers
```

> **Note:** Map 3 sawaalon ka jawab jaldi deta hai: kya ye key yahan hai, iski value kya hai, aur kitni keys hain. Hash map inme se har ek ka jawab average O(1) time me deta hai.

### Input ke sawaal

- Kitne commands? **1 se 4 · 10^4 tak.**
- Naam kya hai? **1 se 8 lowercase letters.**
- `set` kaunsi values use karta hai? **1 se 10^9 tak.** To 0 value kabhi `set` se nahi aati. Ise yaad rakho. Isse ek jaal achhe se chhup jaata hai.
- Kya value `int` se aage badh sakti hai? Sabse badi shuruaat 10^9 hai, aur har `inc` 1 jodta hai. Zyada se zyada 4 · 10^4 commands ke saath value 10^9 + 4 · 10^4 = 1,000,040,000 se neeche rehti hai. `int` 2,147,483,647 tak rakhta hai, to C++ aur Java me `int` kaafi hai.

### Output ke sawaal

- Kitni lines? **Har `get`, `del`, `inc` aur `size` ke liye 1.** `set` kuch print nahi karta.
- Kya output khaali ho sakta hai? **Nahi.** Kam se kam 1 command `set` nahi hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch command lists haath se chalate hain, register ko ek chhoti table ki tarah likh kar.

**Example 1:** upar ke 8 commands → `12`, `MISSING`, `1`, `13`, `2`, `MISSING`, `1`.

**Kyun ye example?** Ye har command use karta hai. Isme missing key par `inc` hai, jise pehle key 0 ke saath banani hai. Isme aisi key par `del` hai jo kabhi thi hi nahi. Aur ye `inc` ke naya item jodne ke baad `size` check karta hai.

**Example 2:**

```
get poha
size
del poha
set poha 5
del poha
size
```

→ `MISSING`, `0`, `MISSING`, `OK`, `0`.

**Kyun ye example?** Pehla `get` missing key ke baare me poochta hai. Sahi `get` register ko khaali chhodta hai, to `size` 0 print karta hai aur pehla `del` `MISSING` print karta hai. Jo bhi `get` chupke se key jod de wo wahan 1 aur `OK` print karega.

**Example 3:** `set idli 3`, `set idli 9`, `get idli`, `inc idli`, `size` → `9`, `10`, `1`.

**Kyun ye example?** Same naam par doosra `set` value badal deta hai. Ye doosra item nahi jodta, to `size` 1 hai, 2 nahi.

Haath se humne kya kiya? Har command ke liye humne table me naam dhoondha, ya paaya ki wo nahi hai. Phir 1 row padhi, likhi ya kaati. Sirf dhoondhna slow hissa hai. Map ye average O(1) me karta hai.

Observations:

- **Har command zyada se zyada 1 key chhoota hai.** To poori samasya `q` map operations hai.
- **"Kya key yahan hai?" map ko badle bina poochna hai.** Samasya ka dil yahi hai.
- **`inc` matlab "1 jodo, 0 se shuru karke".** Ye pichhle problems ka classic counting step hai.

### Brute force

Seedha tareeka register ko jodiyon (naam, packets) ki list rakhta hai. Har command ke liye list ko shuru se dhoondhta hai.

```
pairs = empty list
for each command:
    i = position of k in pairs, or -1
    set: if i < 0 append (k, v) else pairs[i].value = v
    get: print MISSING if i < 0 else pairs[i].value
    del: if i < 0 print MISSING else remove pairs[i], print OK
    inc: if i < 0 append (k, 0); add 1; print the value
    size: print length of pairs
```

Ye saaf taur par sahi hai. List me theek wahi naam hain jo register par hain, aur har command theek wahi karta hai jo statement kehta hai.

Par search poori list par chalta hai. Jab commands bahut alag naam chhoote hain, list lagbhag 4 · 10^4 jodiyon tak badhti hai, aur har search utna kharcha kar sakta hai. Kul milake lagbhag 8 · 10^8 steps tak. Chhote tests ke liye achha checker hai.

### Optimal

List ki jagah naam se packets tak ka hash map rakho. Har command 1 ya 2 map operations ban jaata hai. Ye rahi C++ (`unordered_map<string, int> m`) aur Java (`HashMap<String, Integer> m`) ki table.

| Command | C++ | Java |
| --- | --- | --- |
| `set k v` | `m[k] = v` | `m.put(k, v)` |
| `get k` | `auto it = m.find(k)`; missing agar `it == m.end()` | `Integer x = m.get(k)`; missing agar `x == null` |
| `del k` | `m.erase(k)` 1 ya 0 return karta hai | `m.remove(k)` purani value ya `null` return karta hai |
| `inc k` | `++m[k]` | `m.merge(k, 1, Integer::sum)` |
| `size` | `m.size()` | `m.size()` |

Chalo map ke saath Example 1 chalate hain:

- `set chai 12` → {chai: 12}.
- `get chai` → mila, 12 print karo.
- `get samosa` → nahi mila, `MISSING` print karo. Map ab bhi {chai: 12} hai.
- `inc samosa` → nahi mila, to 0 se shuru hokar 1 banta hai. {chai: 12, samosa: 1}. 1 print karo.
- `inc chai` → 13. 13 print karo.
- `size` → 2.
- `del vada` → hatane ko kuch nahi, `MISSING` print karo.
- `get samosa` → 1 print karo.

7 lines, bilkul expected output.

Aur Example 3, jo badalne ke baare me hai:

- `set idli 3` → {idli: 3}.
- `set idli 9` → key pehle se hai, to `m[k] = v` use overwrite karta hai. {idli: 9}. Ab bhi 1 key.
- `get idli` → 9 print karo.
- `inc idli` → 10. 10 print karo.
- `size` → 1.

C++ me `m[k] = v` aur Java me `m.put(k, v)` dono purani value badal dete hain. Koi bhi 1 key ke liye 2 entries nahi rakhta, kyunki map har key zyada se zyada ek baar rakhta hai. Map aur jodiyon ki list me yahi fark hai, jahan laaparwah `append` doosri idli row jod dega.

Hash map naam itni jaldi kaise dhoondhta hai? Wo naam ko ek number, hash, me badalta hai, aur us number se kai chhote buckets me se 1 chunta hai. Sirf us bucket ke thode naam hamare naam se milaye jaate hain. Jab hash naamon ko achhe se failata hai, ek bucket me lagbhag 1 naam hota hai, to har command average O(1) kharcha karta hai. Hamare naam chhoti random strings hain, to yahan yahi normal case hai.

Ab lalchane wale galat raaste. Har ek asli aadat hai jo kai doosre programs me chalti hai.

**Galat raasta 1: C++ me `m[k]` se padhna.** `m[k]` padhne jaisa dikhta hai. Ye chhota hai, aur missing key ke liye 0 return karta hai. Kyunki `set` ki har value kam se kam 1 hai, aur `inc` hamesha kam se kam 1 deta hai, 0 ka matlab sirf "missing" ho sakta hai. To koi likhta hai:

```cpp
int v = m[k];
out += (v == 0 ? "MISSING" : to_string(v)) + "\n";
```

Jo line ye print karta hai wo sahi bhi hai. **Lekin ye galat jawab deta hai!** Missing key par `operator[]` return karne se pehle use value 0 ke saath **insert** kar deta hai. Example 2 chalao: `get poha` `MISSING` print karta hai, par ab map {poha: 0} hai. `size` 0 ki jagah 1 print karta hai. `del poha` key paata hai aur `MISSING` ki jagah `OK` print karta hai. 1 maasoom dikhne wale read se 2 galat lines.

Fix hai `find` ya `count` se padhna. Ye kabhi insert nahi karte. `m.find(k)` ek iterator return karta hai, aur `m.end()` ka matlab "yahan nahi". `m.count(k)` 1 ya 0 return karta hai.

```cpp
auto it = m.find(k);
if (it == m.end()) out += "MISSING\n";
else out += to_string(it->second) + "\n";
```

`count` ke baad `m[k]` kyun nahi, `find` kyun? Dono sahi hain, kyunki jo key pakka hai us par `m[k]` kuch insert nahi karta. Par wo map ko 2 baar dhoondhta hai. `find` ek baar dhoondhta hai aur entry haath me de deta hai: `it->first` naam hai aur `it->second` value. C++20 me `m.contains(k)` bhi hai, jo `count` se bhi saaf padhta hai.

Chalo Example 2 par 2 versions saath saath rakhte hain. Table har command ke baad map dikhati hai.

| Command | Sahi map | Print hua | `m[k]` read wala map | Print hua |
| --- | --- | --- | --- | --- |
| `get poha` | {} | MISSING | {poha: 0} | MISSING |
| `size` | {} | 0 | {poha: 0} | 1 |
| `del poha` | {} | MISSING | {} | OK |
| `set poha 5` | {poha: 5} | | {poha: 5} | |
| `del poha` | {} | OK | {} | OK |
| `size` | {} | 0 | {} | 0 |

Nuksaan galat read ke 1 command baad dikhta hai, aur `del` ke baad phir gayab ho jaata hai. Aise bugs output ghoor kar dhoondhna mushkil hai, isliye `find` se padhne ki aadat kisi bhi debugging trick se zyada keemti hai.

> **Note:** C++ me `m[k]` ka matlab hai "`k` ki value, zaroorat ho to 0 ke saath banakar". Ye `set` aur `inc` ke liye sahi hai. Lookup ke liye `find` ya `count` use karo.

**Galat raasta 2: `del` jo hamesha `OK` print kare.** Python me `store.pop(k, None)` key hatata hai aur key missing ho to fail nahi hota. To uske baad har case me `OK` print karne ka mann karta hai. Example 1 ise pakadta hai: `del vada` ko `MISSING` print karna hai. Jawab is par depend karta hai ki key thi ya nahi, to check karna padega. C++ me `m.erase(k)` batata hai ki kitni keys hatayi, 1 ya 0. Java me `m.remove(k)` purani value return karta hai, ya `null` agar kuch nahi tha. Python me `pop(k, None)` missing key ke liye `None` return karta hai. Har ek batata hai ki kaunsi line print karni hai.

**Galat raasta 3: Java me `m.get(k) + 1`.** Missing key ke liye `HashMap.get` `null` return karta hai. Map `Integer` objects rakhta hai, aur `+ 1` ko `int` chahiye, to Java `Integer` ko **unbox** karta hai. `null` ko unbox karna `NullPointerException` phenkta hai, aur program crash ho jaata hai. Example 1 me `inc samosa` missing key par pehla `inc` hai, to program wahin mar jaata hai aur kuch bhi print nahi karta. Ye runtime error hai, wrong answer nahi. Iski jagah inme se ek use karo:

```java
m.merge(k, 1, Integer::sum);          // puts 1 if missing, else old + 1, returns the new value
m.put(k, m.getOrDefault(k, 0) + 1);   // the same in 2 steps
```

> **Note:** Java me `HashMap.get` missing key ke liye `null` return karta hai. Us par seedha arithmetic kabhi mat karo. `getOrDefault`, `merge` use karo, ya pehle `null` check karo.

Ek aur Java detail hai. Values `Integer` objects hain, to unme se 2 ko kabhi `==` se compare mat karo. Wo references compare karta hai, aur -128 se 127 ke bahar ki values ke liye fail hota hai. Hum yahan values compare nahi karte, par `x == null` theek hai: wo poochta hai ki koi object hai bhi ya nahi.

`m.containsKey(k)` ke baad `m.get(k)` ka kya? Ye sahi hai, aur kai log pehle yahi likhte hain. Par ye map ko 2 baar dhoondhta hai. Kyunki hamari values kabhi `null` nahi, ek akela `get` dono baatein bata deta hai: `null` matlab missing, baaki kuch bhi value hai. `del` ke saath bhi yahi: ek akela `remove` hatata bhi hai aur batata bhi hai ki kuch tha ya nahi.

**Method sahi kyun hai?** Har pal map me theek wahi naam hain jo register par hain, har ek apne packets ke saath. `set` aur `inc` 1 key jodte ya update karte hain, `del` zyada se zyada 1 key hatata hai, aur `get` aur `size` kuch nahi badalte, kyunki hum `find` aur `get` se padhte hain. To har command ke baad map register se match karta hai, aur har print hui line usi match karte map se padhi jaati hai.

**Python aur JavaScript.** Python `dict` use karta hai: `store.get(k)` missing key ke liye `None` return karta hai aur use kabhi jodta nahi. `store.get(k, 0) + 1` `inc` hai. JavaScript `Map` use karta hai: `has`, `get`, `set` aur `delete`, jahan `delete` `true` ya `false` return karta hai, aur `size` ek property hai, method nahi. C reference chains wali ek chhoti hash table banata hai. Hatayi hui key apni chain me rehti hai par dead mark hoti hai, aur baad ka `set` ya `inc` use phir zinda kar deta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `get` `find` (C++) ya `get` aur `null` check (Java) se padhta hai, taaki kabhi key na jode?
- Kya `del` `OK` sirf tab print karta hai jab key sach me hati?
- Kya `inc` missing key ko 0 se shuru karta hai, taaki uska pehla jawab 1 ho?
- Kya doosra `set` value badalta hai, usme jodta nahi?
- Kya `set` kuch print nahi karta?
- Kya output 1 string me banakar ek baar print hota hai?

[[code-tabs]]

C++ aur Java code command by command milte hain. Dono pehle command word padhte hain. `size` ke baad koi naam nahi, to naam padhne se pehle use sambhala jaata hai. `set` 1 aur token padhta hai, value. C++ `MISSING` tab print karta hai jab `find` `end()` return kare, aur `del` ke liye `erase` ki return value use karta hai. Java `null` check ke saath `get`, `remove` ki return value, aur `inc` ke liye `merge` use karta hai. Dono command words content se compare karte hain: C++ me `std::string` par `==`, aur Java me `equals`, Java strings par kabhi `==` nahi.

## Jaancho aur seekho

Chalo code ko 7 commands par chalate hain. Hum register aur print hoti lines dekhte hain.

[[visual:register-dry-run]]

`set roti 4` roti ko rakhta hai. `get dal` `MISSING` print karta hai, aur register par ab bhi 1 item hai. `inc dal` dal ko 0 ke saath banakar 1 karta hai. `inc roti` use 5 banata hai. `del sabzi` `MISSING` print karta hai. `del dal` `OK` print karta hai. `size` 1 print karta hai, kyunki sirf roti bachi hai.

**Time complexity:** har command average O(1) map operations hai, plus zyada se zyada 8 letters ke naam ko hash karne ka time. Kul milake average O(q). q = 4 · 10^4 ke liye ye bahut chhota hai.

**Space complexity:** O(d), jahan `d` un alag naamon ki ginti hai jo ek saath register par hain.

Dilchasp observations:

- **Dekhne se dekhi hui cheez nahi badalni chahiye.** C++ aur Java dono jaalon ke peeche yahi 1 rule hai.
- **Return value hi jawab hai.** C++ me `erase`, Java me `remove` aur Python me `pop` sab batate hain ki key thi ya nahi.
- **Missing key har language me alag chehra rakhti hai.** C++ `[]` 0 bana deta hai, Java `get` `null` deta hai, Python `d[k]` `KeyError` phenkta hai, aur JavaScript `get` `undefined` deta hai.
- **1 se shuru values C++ bug ko chhupa deti hain.** `get` ki print hui line sahi hai, aur sirf baad ka `size` ya `del` nuksaan dikhata hai.

Humne kaise test kiya:

- Brute force ne, jodiyon ki seedhi list ke saath, har chhota test check kiya.
- Kabhi set na hue naamon par bahut se `get` aur `del`, beech me `size` ke saath, C++ ke `[]` read ko pakadte hain.
- Missing naamon par `del` har baar print hue `OK` ko pakadta hai.
- Naye naamon par bahut se `inc` Java ke `get(k) + 1` ko pakadte hain.
- Set, delete aur phir set hue naam check karte hain ki `del` sach me hatata hai aur `inc` 0 se dobara shuru hota hai.
- 10^9 ke paas values aur bahut se `inc` check karte hain ki `int` kaafi hai.

Aam galtiyan:

- C++ me `m[k]` se padhna, jo key insert kar deta hai.
- Har `del` ke liye `OK` print karna.
- Java me missing key par `m.get(k) + 1`.
- Doosre `set` ko "value me jodo" samajhna.
- `set` ke liye line print karna.
- Java strings ya `Integer` values ko `==` se compare karna.

Is chapter ke related problems: `phonebook-lookup` (bahut se lookups jinhe "nahi mila" sahi batana hai) aur `vote-tally-winner` (`inc` se ginti, phir counts padhna).

Interview follow-ups:

- **Agar aakhir me items naam ke order me print karne hon?** C++ me `map` ya Java me `TreeMap` use karo. Tab har step O(log d) hai, aur keys sorted nikalti hain.
- **Agar `del` ko hatayi hui value print karni ho?** Java me jo `remove` return kare wo print karo. C++ me key `find` karo, `it->second` print karo, phir `m.erase(it)`, jo iterator se bina doosre search ke hatata hai.
- **Agar values 0 ho sakti hain?** Tab 0 ka matlab "missing" nahi rehta, aur C++ ka `[]` bug `get` ki line me bhi dikhta hai. Sahi code nahi badalta: usne kabhi 0 ko signal ki tarah use kiya hi nahi.
- **Agar 1 item par 10^9 `inc` commands hon?** Value 2,147,483,647 se aage ja sakti hai, to C++ me `long long` aur Java me `Long` ya `long` use karo.
- **`undo` command kaise jodoge?** Badlavon ka ek stack rakho, har ek key aur uski purani value ya "absent" ke saath, aur aakhri ko ulatne ke liye pop karo.

**Revision card:** ek hash map; sirf `set` aur `inc` keys jodte hain; C++ me `find` / `count` se aur Java me `get` plus `null` check se padho; `del` `erase` / `remove` ki return value se jawab deta hai; `inc` `++m[k]` ya `merge` se; average har command O(1).

**Map se sawaal use badle bina poochho: find ya get se dekho, aur sirf unhi commands ko key jodne do jinhe jodni chahiye.**
