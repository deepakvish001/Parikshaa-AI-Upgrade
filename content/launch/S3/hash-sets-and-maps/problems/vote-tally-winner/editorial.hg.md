## Samasya

**`n` ballot slips hain, har ek par 1 candidate ka naam. Sabse zyada votes wala candidate aur uske votes print karo. Agar kai candidates top count share karein, to dictionary order me pehle aane wala naam jeetta hai.**

```
Input:
7
mohan
asha
mohan
birju
asha
asha
mohan

Output:
asha 3
```

Mohan aur Asha dono ke 3 votes hain. Dictionary order me "asha" "mohan" se pehle aata hai, to Asha jeetti hai, bhale hi Mohan ka naam pehle padha gaya.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Tie ka rule **naamon** ke baare me hai, time ke baare me nahi. Kise pehle vote mila, ya kiski slip dher me upar thi, isse farak nahi padta.

Statement ko tod kar dekho:

- **Har naam ke votes gino.**
- **Sabse bada count dhoondho.**
- **Us count wale naamon me se sabse chhota naam lo.**
- **Naam, ek space aur count print karo.**

Hal ka dhaancha:

```
slips -> a map name -> count -> the best (count, name) by the rule
```

### Input ke sawaal

- Kitni slips? **1 se 10^5.**
- Naam kya hai? **1 se 10 lowercase letters.** Tab "dictionary order" seedha string comparison hai: C++ me `<`, Java me `compareTo`.
- Kitne candidates? **1 se `n` tak kitne bhi.** Har slip par alag naam bhi ho sakta hai.

### Output ke sawaal

- Ek line: winner ka naam, ek space, aur winner ke votes.

## Hal tak pahuncho

Chalo kuch elections haath se ginte hain.

**Example 1:** kavya rohit kavya zoya kavya rohit → `kavya 3`.

**Kyun ye example?** Saaf winner: Kavya ke 3, Rohit ke 2, Zoya ka 1. Tie rule ki zaroorat nahi, to koi bhi sahi ginti jawab deti hai.

**Example 2:** mohan asha mohan birju asha asha mohan → `asha 3`.

**Kyun ye example?** Top par tie, jahan pehla padha gaya naam sabse chhota nahi hai. Jo program "pehle dekha" se tie todta hai wo `mohan 3` print karta hai.

**Example 3:** z → `z 1`.

**Kyun ye example?** 1 slip, 1 letter ka naam. Winner ke paas sirf 1 vote hai.

Observations:

- Hume har naam ka count chahiye: "is naam ke count me 1 jodo". Ye naam se count ka map hai.
- Winner sirf counts aur naamon par depend karta hai, slips ke order par kabhi nahi.
- To chunaav aise rule se hona chahiye jo (count, naam) dekhe. Map ko kis order me chalte hain, ye maayne nahi rakhna chahiye.

### Brute force

Har alag naam ko sorted order me lo. Saari slips scan karke uske votes gino. Use rakho agar uska count ab tak ke best se strictly bada ho.

```
best = none, bestCount = 0
for each different name x, in sorted order:
    c = number of slips equal to x
    if c > bestCount: best = x, bestCount = c
print best, bestCount
```

Naamon ko sorted order me strict `>` ke saath try karne se tie par sabse chhota naam rehta hai. Ye sahi hai, par `d` alag naamon ke saath ye slips ko `d` baar scan karta hai: O(n · d). Agar har slip alag ho, to ye 10^10 steps hain.

### Optimal

1 pass me hash map se sab gino, phir map ko ek baar chalo aur poore rule se compare karo.

```
count = empty map
for each slip name: count[name] = count[name] + 1
best = none, bestCount = 0
for each (name, c) in count, in any order:
    if c > bestCount or (c == bestCount and name < best):
        best = name, bestCount = c
print best, bestCount
```

Har update average O(1) hai, aur aakhri walk O(d). Poora program average O(n) hai.

- **C++:** `unordered_map<string, int> count;` aur `count[name]++`. Yahan `[]` bilkul sahi hai: naya naam 0 ke saath banta hai aur phir 1 ho jata hai. Phir `for (const auto& [name, c] : count)` se chalo aur `c` aur `name` ko rule se compare karo.
- **Java:** `HashMap<String, Integer> count;` aur `count.merge(name, 1, Integer::sum)`. `merge` naye naam ke liye 1 rakhta hai aur purane me 1 jodta hai. `put` ke saath `count.getOrDefault(name, 0) + 1` bhi chalta hai. Counts boxed `Integer` objects hain; unhe `int` me unbox karke compare karo, kyunki values 127 ke paar jaane par 2 `Integer` objects par `==` objects compare karta hai, values nahi.

Ab lalchaane wala galat mod. "Map me pehle se har candidate hai, to use chalo aur sabse zyada votes wala pehla rakh lo." **Lekin ye galat jawab deta hai!** `unordered_map` aur `HashMap` apni keys us order me dete hain jo hash table se aata hai, na alphabet se aur na slips se. Hamare tests par ye program aksar aisa naam print karta hai jo sabse chhota nahi, jaise slips alpha zeta alpha zeta ke liye `zeta 2`. Usse bhi bura, wahi code doosre compiler par alag jawab de sakta hai.

> **Note:** Jab order maayne rakhta ho, to hash-map order me kabhi print ya chunaav mat karo. Ya to tie rule comparison me likho, ya keys bahar copy karke sort karo.

Doosra galat mod hai "pehle dekha jeetta hai". Ye naamon ki list us order me rakhta hai jisme wo pehli baar aaye aur top count wala pehla le leta hai. Ye ek asli, fixed order hai, par galat wala. Example 2 me Mohan pehle aata hai, to ye `mohan 3` print karta hai.

> **Note:** Python ka `dict` aur Java ka `LinkedHashMap` insertion order rakhte hain. Wo "pehle dekha" order hai, to unhe bhi tie rule chahiye.

## Code likho

Pehle sanity checks:

- Kya har slip apne naam ke count me theek 1 jodti hai?
- Kya chunaav pehle count aur phir naam compare karta hai?
- Kya slips shuffle karne par result wahi rehta hai?

[[code-tabs]]

C++ `count[name]++` se ginta hai aur `c > best_c || (c == best_c && name < best)` se compare karta hai. Java `merge` aur `compareTo` use karta hai. Python `get(name, 0) + 1` ke saath `dict` use karta hai. JavaScript `Map` use karta hai, aur strings par uska `<` lowercase naamon ke liye wahi order deta hai. C ki library me hash map nahi hai, to wo 2^18 slots par ek chhota sa banata hai aur naamon ko `strcmp` se compare karta hai.

## Jaancho aur seekho

Chalo code ko doosre sample par chalaate hain. Dekho 7 votes kaise gine jaate hain, phir map par walk: pehle Mohan aage hai, aur tie par Asha aage nikal jaati hai kyunki uska naam chhota hai.

[[visual:vote-tally-dry-run]]

**Time complexity:** average O(n): har slip par 1 map update aur `d` naamon par 1 walk. Brute force O(n · d) tha.

**Space complexity:** map ke liye O(d).

Dilchasp observations:

- **Ginti ke liye `[]` sahi auzaar hai.** Missing key ko 0 ke saath banana theek wahi hai jo counter chahta hai. Pure lookup me ye bug hota.
- **Poora rule walk ke order ko bekaar kar deta hai.** "Zyada votes, phir chhota naam" ke saath map ka har order wahi winner deta hai.
- **Ties me hi chhupe bugs rehte hain.** Example 1 lagbhag kisi bhi code se pass hota hai; example 2 nahi.

Aam galtiyan:

- Hash-map order me top count wala pehla naam rakhna.
- Tie ko pehle kaun dikha se todna.
- Java ke 2 `Integer` counts ko `==` se compare karna.

Is chapter ke related problems: `phonebook-lookup` (ek map jo count ki jagah value rakhta hai) aur `frequency-of-frequencies` (counts ke upar bana doosra map).

Interview follow-ups:

- **Agar poori table print karni ho, votes aur phir naam se sorted?** (name, count) pairs ko vector ya list me copy karo aur us comparator se sort karo. Hash map se seedha kabhi print mat karo.
- **Agar votes live aayein aur har slip ke baad leader dikhana ho?** Current leader rakho. Har update ke baad sirf badle hue naam ko leader se compare karo, kyunki sirf uska count badla. Ye har slip par O(1) extra hai.

**Revision card:** election winner: `count[name]++` se gino (Java `merge(name, 1, Integer::sum)`), phir `c > bestC || (c == bestC && name < best)` ke saath 1 walk. Average O(n). Tie par hash-map order (WA) aur tie par pehle dekha (WA) dono fail hote hain.

**Rule se chuno, map ke order se kabhi nahi.**
