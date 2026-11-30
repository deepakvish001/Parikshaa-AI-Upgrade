## Samasya

**Tokens ka ek box khaali shuru hota hai. `q` commands chalao: `give t x` kind `t` ke `x` tokens box me daalta hai, `take t x` kind `t` ke `x` tokens nikaalta hai (ya saare, agar kam bache hain) aur print karta hai ki kitne nikle, `ask t` print karta hai ki box me kind `t` ke kitne tokens hain, aur `kinds` print karta hai ki kitne alag kinds ke box me kam se kam 1 token hai.**

```
Input:
9
give kite 3
give top 2
ask kite
take kite 5
ask ball
kinds
give ball 4
take top 1
kinds

Output:
3
3
0
1
1
2
```

Box ko 3 kite tokens aur 2 top tokens milte hain, to `ask kite` 3 print karta hai. `take kite 5` ko sirf 3 milte hain aur wo saare 3 le leta hai. Abhi tak kisi ne ball nahi diya, to `ask ball` 0 print karta hai. Ab sirf top tokens bache hain: `kinds` 1 print karta hai. Phir 4 ball tokens aate hain, 1 top token jaata hai, aur `kinds` 2 print karta hai, top aur ball ke liye.

## Samasya samjho

Ye ek revision problem hai, to statement container ka naam nahi leta. Chalo pehle likhte hain ki box ko kya-kya karna hai, aur phir chunte hain.

> **Note:** Jo command sirf data **padhta** hai, use data kabhi **badalna** nahi chahiye. Yahan `ask t` ek read hai. Ye vaakya yaad rakho: is module ka sabse mashhoor jaal theek isi niyam ko todta hai, aur ye problem use pakadne ke liye bana hai.

Statement ko tod kar dekho:

- **`give t x`** kind `t` ke count me `x` jodta hai. Naya kind 0 se shuru hota hai. Ye kuch print nahi karta.
- **`take t x`** kind `t` ke `min(x, count)` tokens leta hai aur wo number print karta hai. Agar kind ke 0 tokens hain, to 0 print karta hai.
- **`ask t`** kind `t` ka count print karta hai, jo kabhi na diye gaye kind ke liye, ya jiske saare tokens chale gaye, 0 hai.
- **`kinds`** print karta hai ki kitne kinds ka count kam se kam 1 hai. Jis kind ke saare tokens le liye gaye, wo **nahi** gina jaata.

Hal ka dhaancha:

```
count = empty "name -> number" table
give t x -> count[t] += x
take t x -> got = min(x, count of t); lower it by got; print got
ask t    -> print the count of t, or 0
kinds    -> print how many names have a count >= 1
```

### Input ke sawaal

- Kitne commands? **1 se 10^5.**
- Naam kya hai? **1 se 8 chhote English letters.** To naam strings hain, chhote numbers nahi jinhe hum array index bana saken.
- `x` kitna bada? **1 se 1000.** Agar har command 1 kind ke 1000 tokens de, tab bhi count zyada se zyada 10^5 · 1000 = 10^8 hai, jo 32-bit `int` me aa jaata hai.
- Kya `take` ya `ask` aise kind ka naam le sakte hain jo kabhi diya hi nahi gaya? **Haan,** aur tests ye aksar karte hain.

### Output ke sawaal

- Har `take`, `ask` aur `kinds` ke liye ek line, order me. `give` kuch print nahi karta.
- Kam se kam 1 command `give` nahi hai, to output kabhi khaali nahi hota.

## Hal tak pahuncho

Chalo pehle kuch commands haath se chalaate hain.

**Example 1:** upar wala sample → `3`, `3`, `0`, `1`, `1`, `2`.

**Kyun ye example?** Isme saare 4 commands hain. Isme ek `take` hai jo box me jitna hai usse zyada maangta hai, ek `ask` hai aise kind ke baare me jo abhi exist nahi karta, aur dono ke turant baad ek `kinds`. Jo program `ask ball` par table badal deta hai, ya kite ko 0 count ke saath rakhta hai, wo pehle `kinds` ke liye 1 ki jagah 2 print karta hai.

**Example 2:** `ask lattoo`, `kinds`, `take lattoo 1` → `0`, `0`, `0`.

**Kyun ye example?** Box poore samay khaali hai. Har jawab 0 hai, aur theek yahin laaparwah lookups galat hote hain. Ek tarah ka program `kinds` ke liye 1 print karta hai, aur doosra pehli line par crash hota hai.

**Example 3:** `give mango 1`, `give mango 1`, `give apple 7`, `take apple 7`, `kinds`, `ask mango` → `7`, `1`, `2`.

**Kyun ye example?** Same kind ke 2 gives milkar 2 bante hain. Phir apple theek 0 par pahunchta hai, to use kind ke roop me ginna band hona chahiye. Sirf mango bachta hai.

Hamare haathon ne kya kiya? Har command ke liye humne apne notes me 1 naam dhoondha aur uska number padha ya badla. `kinds` ke liye humne un naamon ko gina jinka number 0 nahi tha. Aur jab kisi ne sirf poochha, tab humne koi naya naam nahi likha.

Observations:

- Har command theek 1 naam chhoota hai, `kinds` ko chhod kar, jise saare naamon par ek ginti chahiye.
- `kinds` aasaan ho jaata hai agar table me **sirf** wo naam hon jinka count kam se kam 1 hai. Tab `kinds` bas table ka size hai.
- Ise sach rakhne ke liye, count 0 hote hi naam hataana hoga, aur read par kabhi naam nahi jodna hoga.

### Kaunsa auzaar aur kyun

Hume chahiye: naam dhoondhna, uska number badalna, use hataana, aur naamon ki ginti jaanna. Chalo is module ke 3 candidates compare karte hain, jahan `d` table me alag naamon ki ginti hai.

| Container | find a name | add or change | remove a name | number of names |
|---|---|---|---|---|
| `vector` of (name, count) pairs | O(d) | O(d) | O(d) | O(1) |
| `map` / `TreeMap` | O(log d) | O(log d) | O(log d) | O(1) |
| `unordered_map` / `HashMap` | O(1) on average | O(1) on average | O(1) on average | O(1) |

Pairs ki list kaam karti hai, par har command use poora chalta hai. Sorted map kaafi tez hai: 10^5 naamon ke liye har command par lagbhag 17 steps. Hash map yahan sabse tez hai, kyunki hume naam kabhi sorted order me nahi chahiye. Dono maps apna size O(1) me batate hain, aur wahi hamara `kinds` hai.

Set kyun nahi? Set bata sakta hai ki kind box me hai ya nahi, par ye nahi ki uske kitne tokens hain. Hume har naam ke liye ek number chahiye, to hume map chahiye, set nahi.

To auzaar hai **naam se count ka hash map**, 1 niyam ke saath: naam map me tabhi tak hai jab tak uska count kam se kam 1 hai.

### Brute force

Sabse seedha sahi program `[name, count]` pairs ki ek saadi list rakhta hai. Naam dhoondhne ke liye list ko shuru se chalo. Agar naam nahi hai, to use count 0 ke saath append karo. `kinds` ke liye list chalo aur un pairs ko gino jinka count kam se kam 1 hai.

```
pairs = []
find(t):   walk pairs; return the pair with name t, or append [t, 0]
give t x:  find(t).count += x
take t x:  p = find(t); got = min(x, p.count); p.count -= got; print got
ask t:     print find(t).count
kinds:     print how many pairs have count >= 1
```

Ye saaf taur par sahi hai, kyunki `kinds` har count dobara check karta hai. Dhyaan do ki brute force apni list me count 0 wale naam rakh sakta hai, aur ye theek hai **sirf isliye** ki uska `kinds` counts check karta hai.

Par ye dheema hai. Ek test 4.5 · 10^4 alag naam deta hai aur phir 4.5 · 10^4 aise naamon ke baare me poochhta hai jo wahan nahi hain. Har aisa ask poori list chalta hai. Ye lagbhag 2 · 10^9 string compares hain. Iska hamara C++ version lagbhag 6 second chala, aur limit 1 second hai.

### Optimal

Naam se count ka hash map `box` use karo, aur niyam rakho: **`box` ki har key ka count kam se kam 1 hai**. Phir:

```
give t x: box[t] += x                         (a new key starts at 0, so it becomes x >= 1)
take t x: if t is in box: got = min(x, box[t]); lower it; if it is 0 now, erase t
          else got = 0
          print got
ask t:    print box's value for t if t is a key, else 0   (no insert!)
kinds:    print the size of box
```

Ye sahi kyun hai? Shuru me box aur map dono khaali hain, to niyam sach hai. `give` ya to pehle se kam se kam 1 wala count badhata hai, ya count `x` ke saath key banata hai, jo kam se kam 1 hai. `take` count ghataata hai, aur agar wo 0 par pahunche to key turant erase karta hai. `ask` aur `kinds` kuch nahi badalte. To har command ke baad keys theek wahi kinds hain jinke kam se kam 1 token hai. Isse map ka size `kinds` ka jawab banta hai, aur key ki value `ask` ka jawab.

Ab C++ me lalchaane wala galat raasta. `give` ke liye `box[t]` itna kaam ka hai ki student use har jagah use karta hai, `ask` ke liye bhi:

```cpp
out += to_string(box[t]) + '\n';   // ask
```

Ye sahi number print karta hai, missing naam ke liye 0 bhi. Chalo ise Example 2 par chalaate hain. `ask lattoo` 0 print karta hai. Phir `kinds` `box.size()` print karta hai, jo 1 hai. **Lekin ye galat jawab deta hai!** Box khaali hai, aur `kinds` ko 0 print karna chahiye. Hua kya? C++ me missing key par `operator[]` us key ko value 0 ke saath **insert** karta hai aur phir use return karta hai. To ek read write ban gaya, aur hamara niyam toot gaya: ab map me count 0 wali ek key hai.

Yahi bug Example 1 me bhi chhupa hai, aur wahan use dekhna zyada mushkil hai. `take kite 5` ke baad map {top: 2} hai. `ask ball` 0 print karta hai, jo sahi lagta hai, par map ab {top: 2, ball: 0} hai. To pehla `kinds` 1 ki jagah 2 print karta hai. Phir `give ball 4` ball ko asli kind bana deta hai, aur doosra `kinds` 2 print karta hai, jo phir se sanyog se sahi hai. Aisa program kismat se bahut tests pass karta hai. Wo tabhi fail hota hai jab missing naam ka `ask` kisi `kinds` se pehle aaye, aur beech me wo naam diya na jaaye. Isiliye hamare tests missing naamon ke baare me itni baar poochhte hain.

> **Note:** C++ me `m[key]` ek write hai, tab bhi jab tum sirf result padhte ho. Read ke liye `m.find(key)` use karo aur `m.end()` se compare karo, ya key hai ya nahi ye test karne ke liye `m.count(key)`. `m[key]` sirf wahan use karo jahan tum sach me missing key banana chahte ho, jaise `give` me `m[t] += x`.

Java me ulta jaal hai. `HashMap.get(t)` kabhi kuch insert nahi karta. Missing key ke liye wo `null` return karta hai. Khatra agle kadam me hai. Student likhta hai `int c = box.get(t);`. Java ko `Integer` object ko `int` me badalna padta hai, jise unboxing kehte hain. `null` ko unbox karna `NullPointerException` phenkta hai. Example 2 par program pehli hi line par crash hota hai, jo runtime error hai.

> **Note:** Java me count `box.getOrDefault(t, 0)` se padho, ya `box.get(t)` ko `Integer` me rakho aur use karne se pehle `null` check karo. `box.merge(t, x, Integer::sum)` 1 call me count me `x` jodta hai aur missing key banata hai.

Ek teesri galti bhi hai, aur wo zyada chupchaap hai. Program sahi padhta hai, par `take` par sirf count ghataata hai aur 0 par key kabhi erase nahi karta. Phir `kinds` `box.size()` print karta hai, jo bina tokens wale kinds ko bhi ginta hai. Example 3 par apple count 0 ke saath map me reh jaata hai, aur `kinds` 1 ki jagah 2 print karta hai.

> **Note:** Agar tum keys erase nahi karna chahte, to ek alag number `kinds` rakho. Jab count 0 se kam se kam 1 par jaaye to 1 jodo, aur jab count kam se kam 1 se 0 par aaye to 1 ghatao. C reference theek yahi karta hai. Dono tareeke sahi hain; dono ka aadha-aadha mila dena sahi nahi.

Ab 2 main languages detail me.

**C++: `unordered_map<string, int>`.** `give` ke liye `box[t] += x`. `take` ke liye `auto it = box.find(t)`. Agar `it != box.end()`, to `min(it->second, x)` lo, `it->second` ghatao, aur 0 par pahunchne par `box.erase(it)` bulao. `ask` ke liye `it->second` ya 0 print karo. `kinds` ke liye `box.size()` print karo. `std::map<string, int>` bhi kaam karta hai, same calls ke saath, har ek O(log d) me.

**Java: `HashMap<String, Integer>`.** `give` ke liye `box.merge(t, x, Integer::sum)`. `take` ke liye `Integer have = box.get(t)`; agar ye `null` nahi hai, to `got` nikalo, phir `box.remove(t)` ya `box.put(t, have - got)`. `ask` ke liye `box.getOrDefault(t, 0)`, aur `kinds` ke liye `box.size()`. Input `BufferedReader` aur `StringTokenizer` se padho, `Scanner` se nahi, jo 10^5 lines ke liye dheema hai.

**Python: `dict`.** `box.get(t, 0)` kabhi insert nahi karta. `box.pop(t, None)` key missing ho to bhi bina error ke erase karta hai. `len(box)` `kinds` hai. Dhyaan do ki `collections.defaultdict` me C++ jaisa hi jaal hai: missing key par `box[t]` padhna use insert kar deta hai.

**JavaScript: `Map`.** `box.get(t) ?? 0` safely padhta hai, `box.delete(t)` erase karta hai, aur `box.size` `kinds` hai.

**C.** C me map nahi hai. Naam me zyada se zyada 8 letters hain, to wo 1 number me aa jaata hai: har letter base 27 me 1 se 26 tak ka ek digit hai. C reference in numbers ki open addressing wali hash table rakhta hai, aur aakhri note jaisa alag `kinds` counter.

## Code likho

Pehle sanity checks:

- Kya `give` missing naam banata hai, aur kya `take` count 0 par pahunchne par naam erase karta hai?
- Kya `take` aur `ask` bina kuch insert kiye padhte hain (C++), aur bina `null` unbox kiye (Java)?
- Kya `take` `min(x, count)` print karta hai, aur missing naam ke liye 0?
- Kya `kinds` map ka size hai, aur kya map me sirf kam se kam 1 wale counts hain?
- Kya saara output 1 string me jama hokar ek baar print hota hai?

[[code-tabs]]

C++ aur Java programs me same loop hai: command padho, phir 4 me se 1 chhota kaam karo. C++ me 3 reads `find` use karte hain, aur sirf `give` `box[t]` use karta hai. Java me 3 reads `null` check ke saath `get` ya `getOrDefault` use karte hain, aur `give` `merge` use karta hai. C++ output 1 `string` me jama karta hai, aur Java 1 `StringBuilder` me. Python version saare tokens ek saath padhta hai aur jawab list `out` me rakhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har command ke baad map dekhte hain.

[[visual:token-lookup-trap-dry-run]]

`give kite 3` aur `give top 2` map ko {kite: 3, top: 2} banate hain. `ask kite` 3 padhta hai. `take kite 5` saare 3 kite tokens leta hai, aur count 0 par pahunchta hai, to kite erase hota hai: {top: 2}. `ask ball` ko koi key nahi milti aur wo bina key jode 0 print karta hai. To `kinds` 1 print karta hai. `give ball 4` ek key jodta hai, `take top 1` top ko 1 par laata hai, aur `kinds` 2 print karta hai. Output 3, 3, 0, 1, 1, 2 hai.

**Time complexity:** average O(q · L), jahan L ≤ 8 naam ki lambai hai: har command 1 hash map operation hai, aur naam ka hash O(L) ka hai. `map` ke saath ye O(q · L · log q) hai. Brute force O(q · d · L) tha.

**Space complexity:** worst case me O(q · L), jab har `give` naya naam laata hai.

Dilchasp observations:

- **Data ke baare me ek niyam mushkil query ko muft bana deta hai.** Kyunki map me sirf tokens wale kinds hain, `kinds` bas uska size hai.
- **Har read ko niyam bachaana chahiye.** C++ me khatarnaak read `m[key]` hai, Java me `get` se aaye `null` ka unboxing, aur Python me `defaultdict`.
- **Jab sorted order kabhi nahi chahiye, tab hash map sahi default hai.** `map` ya `TreeMap` tabhi use karo jab sawaal "sabse chhota", "agla" ya ek range poochhe.

Humne kaise test kiya:

- Brute force ne, jo `kinds` ke liye har kind dobara ginta hai, har chhota test check kiya.
- Jin tests me kabhi na diye gaye naamon ke liye bahut saare `ask` aur `take` hain, wo read par `box[t]` aur Java unboxing crash pakadte hain.
- Jin tests me `take` aksar bache hue se zyada maangta hai, wo counts ko 0 par girate rehte hain, aur kabhi erase na karne wala map pakadte hain.
- 2 tests 4.5 · 10^4 alag naam dete hain aur phir missing naam poochhte hain, jo pairs ki list ko pakadta hai.
- Sirf 1 naam wala test, aur 3000 naamon wala test, saade cases check karte hain.

Aam galtiyan:

- C++ me `ask` ya `take` me `box[t]` use karna, to read count 0 wali key insert kar deta hai.
- Java me `int c = box.get(t)` likhna, to missing naam program crash kar deta hai.
- Count 0 par pahunchne par naam erase karna bhool jaana.
- `take` ko `min(x, count)` lene ki jagah count 0 se neeche le jaane dena.
- Har command ke liye pairs ki list me dhoondhna.

Is chapter ke related problems: `boxed-id-match` (ek aur Java boxing jaal: 2 `Integer` objects ko `==` se compare karna) aur `top-k-frequent` (wahan bhi count map kadam 1 hai).

Interview follow-ups:

- **Agar sabse zyada tokens wala kind bhi chahiye to?** Ek doosra structure rakho: (count, name) pairs ka sorted set, har badlaav par update kiya hua, ya lazy deletion wala heap. Phir jawab uska sabse bada element hai.
- **Agar naam lambe ho sakein, maan lo 10^5 letters?** Tab naam ka hash O(L) ka hai, to total O(saare naamon ki kul lambai) hai. Ye ab bhi theek hai; bas input tez padho.
- **Kya hash map hamesha O(1) hai?** Sirf average me. Agar bahut saare naam same bucket me girein, to har lookup wo bucket chalta hai. Kuch contest sites par log integer keys wale `unordered_map` ke default hash ke khilaaf tests banate hain. `map` hamesha O(log d) hai, to jab pakka na ho tab wo safe choice hai. Is problem me dono aaraam se pass hote hain.

**Revision card:** naam se count hash map hai: `unordered_map<string, int>` ya `HashMap<String, Integer>`. Sirf kam se kam 1 wale counts rakho, to `kinds` `size()` hai. `box[t] += x` ya `merge` se likho; `find` ya `getOrDefault` se padho. Read par `box[t]` WA hai (wo 0 insert karta hai), `int c = box.get(t)` RE hai (wo `null` unbox karta hai), zero rakhna WA hai, aur pairs ki list TLE hai.

**Read kabhi write nahi karta: C++ me `find` se padho, Java me `null` check karo, aur map ka size sach rehta hai.**
