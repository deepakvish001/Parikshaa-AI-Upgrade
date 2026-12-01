## Samasya

**Ek line `n` parcels se shuru hoti hai, aage se peeche tak likhe hue. `q` commands chalao: `in x` parcel `x` ko peeche jodta hai, `urgent x` use aage jodta hai, `ship` aage wala parcel leta hai, `return` peeche wala parcel leta hai, aur `turn` poori line ko ghuma deta hai. Har liya gaya parcel print karo (ya `EMPTY` agar line khaali hai), aur end me line ko aage se peeche tak print karo, ya `EMPTY`.**

```
Input:
3 8
31 52 18
in 60
ship
urgent 9
turn
ship
in 44
return
ship

Output:
31
60
44
18
52 9
```

`in 60` ke baad line 31 52 18 60 hai, aur `ship` 31 leta hai. Phir 9 aage jata hai: 9 52 18 60. Turn ise 60 18 52 9 bana deta hai, to agla `ship` 60 leta hai. Parcel 44 peeche judta hai, aur `return` use turant le leta hai. Aakhri `ship` 18 leta hai, aur 52 9 bachta hai.

## Samasya samjho

Ye ek revision problem hai. Statement nahi batata ki kaunsa container use karna hai. Use chunna aadha kaam hai, to chalo dheere padhte hain aur likhte hain ki line ko theek kya-kya karna hai.

> **Note:** Container chunne se pehle har operation likho jo problem ko chahiye, aur wo kitni baar ho sakta hai. Yahan 5 hain: peeche jodna, aage jodna, aage se lena, peeche se lena, aur poori line ghumana. Har ek 10^5 baar tak ho sakta hai.

Statement ko tod kar dekho:

- **`in x`** parcel `x` ko line ke peeche rakhta hai. Ye kuch print nahi karta.
- **`urgent x`** parcel `x` ko line ke aage rakhta hai. Ye kuch print nahi karta.
- **`ship`** aage wala parcel leta hai aur uski id print karta hai. Agar line khaali hai, to `EMPTY` print karta hai aur kuch nahi badalta.
- **`return`** peeche wala parcel leta hai aur uski id print karta hai, ya khaali line par `EMPTY` print karta hai.
- **`turn`** line ko ghuma deta hai. Purana peechha ab aage hai, aur purana aage ab peeche hai. Ye kuch print nahi karta.
- **Aakhri line** poori line hai, aage se peeche tak, spaces se alag, ya `EMPTY`.

Hal ka dhaancha:

```
line = the n starting parcels, front first
for each command:
    in x     -> add x at the back
    urgent x -> add x at the front
    ship     -> print and remove the front parcel, or print EMPTY
    return   -> print and remove the back parcel, or print EMPTY
    turn     -> front and back swap roles
at the end: print the line from front to back, or EMPTY
```

### Input ke sawaal

- Kitne parcels aur commands? **Shuru me 1 se 2 · 10^5 parcels, 1 se 10^5 commands.**
- Ids kitni badi? **1 se 10^9.** Ye 32-bit `int` me aa jaati hai. Hum ids ko jodte nahi, to overflow ka koi dar nahi.
- Kya 2 parcels ki same id ho sakti hai? **Haan.** Hum sirf ids print karte hain, to barabar ids theek hain.
- Kya `turn` lagataar kai baar aa sakta hai? **Haan.** Lagataar 2 turns line ko waisa hi bana dete hain jaisi wo thi.

### Output ke sawaal

- Har `ship` aur har `return` ke liye ek line, order me, phir poori line ki 1 aakhri line. Jodne wale commands aur turns kuch print nahi karte.
- Shabd `EMPTY` 2 jagah aata hai: khaali line se lene par, aur aakhri line me jab koi parcel nahi bacha.

## Hal tak pahuncho

Chalo pehle kuch commands haath se chalaate hain.

**Example 1:** upar wala sample → `31`, `60`, `44`, `18`, `52 9`.

**Kyun ye example?** Isme saare 5 commands hain, aur turn beech me aata hai. Turn ke baad `ship` ko purane peeche se lena hai aur `in` ko purane aage par jodna hai. Jo program turn bhool jaata hai, wo doosre lene par 60 ki jagah 9 print karta hai.

**Example 2:** line `5`, phir `return`, `ship`, `turn`, `return`, `urgent 8`, `in 3` → `5`, `EMPTY`, `EMPTY`, `8 3`.

**Kyun ye example?** Akela parcel turant chala jaata hai, aur phir 2 lene wale commands khaali line paate hain. Har ek ko `EMPTY` print karna hai aur crash nahi hona hai. Khaali line ka turn kuch nahi badalta. Phir 8 aage jaata hai aur 3 peeche, to line 8 3 hai.

**Example 3:** line `1 2 3 4`, phir `turn`, `turn`, `turn`, `ship` → `4`, `3 2 1`.

**Kyun ye example?** 3 turns 1 turn ke barabar hain. To `ship` 4 leta hai, purana peechha, aur aakhri line ghumaaye hue order me chhapti hai, 3 2 1.

Hamare haathon ne kya kiya? `ship` aur `return` ke liye humne sirf line ke 2 ends chhue. `turn` ke liye humne dimaag me ek bhi parcel nahi hilaaya. Humne bas line ko doosri taraf se padhna shuru kiya. Ye doosra idea hi is problem ki chaabi hai.

Observations:

- Har jodna aur har lena ek end par hota hai. Beech me kuch nahi ghusaaya jaata, aur kuch dhoondha nahi jaata.
- Turn ye nahi badalta ki line me kaun se parcels hain, ya wo ek doosre ke bagal me kaise baithe hain. Wo sirf ye badalta hai ki hum kis end ko aage kehte hain.
- To kitne bhi turns ke baad line parcels ki wahi row hai, ya to left se right padhi hui ya right se left.

### Kaunsa auzaar aur kyun

Ab container chunte hain. Hum candidates ko 5 operations se compare karte hain, wahi jo humne is module me seekha.

| Container | add at back | add at front | take front | take back | turn |
|---|---|---|---|---|---|
| `vector` / `ArrayList` | O(1) | O(n) | O(n) | O(1) | O(n) with `reverse` |
| `stack` | O(1) | not possible | not possible | O(1) | not possible |
| `queue` | O(1) | not possible | O(1) | not possible | not possible |
| `deque` / `ArrayDeque` | O(1) | O(1) | O(1) | O(1) | O(1) with a flag |

`vector` sirf apne peeche tez hai. Index 0 par jodna ya hataana har doosre element ko 1 jagah khiskaata hai. `stack` aur `queue` dono me se har ek hume 4 end operations me se sirf 2 deta hai. Sirf **deque** ("double-ended queue") saare 4 O(1) me karta hai.

Turn kisi bhi container ka operation nahi hai. Hum use 1 extra variable se sambhaalenge, aur Optimal hisse me dekhenge ki wo kaafi kyun hai.

### Brute force

Sabse seedha program kahaani ki nakal karta hai. Parcels ko ek saade array me rakho, aage wala index 0 par. `in x` end me append karta hai. `urgent x` index 0 par insert karta hai. `ship` index 0 hataata hai. `return` aakhri element hataata hai. `turn` sach me array ko reverse karta hai.

```
line = list of the n parcels
in x     -> line.append(x)
urgent x -> line.insert(0, x)       # shifts every parcel
ship     -> line.pop(0)             # shifts every parcel
return   -> line.pop()
turn     -> line.reverse()          # touches every parcel
```

Ye saaf taur par sahi hai, kyunki array hamesha theek line jaisa dikhta hai. Par kitna kaam hai? 2 · 10^5 parcels ke saath 1 `ship` lagbhag 2 · 10^5 numbers hilaata hai. 10^5 aise commands lagbhag 2 · 10^10 numbers hilaate hain. Turn ki keemat bhi utni hi hai. Memory copy tez hoti hai, phir bhi iska hamara C++ version (`erase(begin())` wala `vector`) sabse bade tests par lagbhag 1.6 second leta tha, aur limit 1 second hai.

Phir bhi ye kaam ka hai. Chhote tests par ye itna seedha hai ki hum is par bharosa karte hain, aur isse tez program ko check karte hain.

Ab lalchaane wala galat raasta. Ek student dekhta hai ki "aakhri joda gaya parcel aksar pehle jaata hai" aur `stack` utha leta hai. Har jodna `push` hai, aur `ship` aur `return` dono `pop` hain. Chalo ise Example 1 par chalaate hain. Stack me 31 52 18 hain, 18 top par. `in 60` 60 ko push karta hai. Phir `ship` top pop karke 60 print karta hai. **Lekin ye galat jawab deta hai!** Aage wala parcel 31 hai, aur `ship` ko 31 print karna chahiye. Stack ka sirf 1 end khula hai, aur ye line dono ends par khuli hai.

> **Note:** `stack` aur `queue` galti se kamzor deques nahi hain. C++ me `std::stack` aur `std::queue` `std::deque` ke upar bane hain, aur jo calls allowed nahi, unhe chhupa dete hain. Agar problem ko dono ends chahiye, to seedha deque use karo.

### Optimal

4 end operations ke liye deque use karo, aur turn ke liye 1 integer `flip`.

`flip = 0` ka matlab hai ki deque ka left end line ka aage hai. `flip = 1` ka matlab hai ki line odd baar ghumi hai, to deque ka right end aage hai. `turn` bas itna karta hai: `flip = 1 - flip`. Koi parcel nahi hilta.

Phir har command deque ka ek end chunta hai:

```
deque d, flip = 0
in x     -> if flip == 0: d.push_back(x)  else: d.push_front(x)
urgent x -> if flip == 0: d.push_front(x) else: d.push_back(x)
ship     -> if empty: EMPTY; else if flip == 0: take from the left, else from the right
return   -> if empty: EMPTY; else if flip == 0: take from the right, else from the left
turn     -> flip = 1 - flip
end      -> print d left to right if flip == 0, right to left if flip == 1
```

Ye sahi kyun hai? Hum har command ke baad 1 niyam sach rakhte hain: "`flip = 0` hone par deque ko left se, ya `flip = 1` hone par right se padhne par line aage se peeche tak milti hai". Shuru me `flip = 0` hai aur deque me parcels order me hain, to niyam sach hai. Turn asli line ko ulta karta hai, aur `flip` badalna padhne ki disha ulti karta hai, to niyam ab bhi sach hai. Baaki 4 commands ke liye code deque ka theek wahi end chunta hai jise niyam aage ya peeche kehta hai. To har command ke baad niyam sach rehta hai, aur aakhri line, usi tarah padhi hui, asli line hai.

Chalo niyam ko Example 3 par check karte hain. Deque 1 2 3 4 hai aur kabhi nahi badalta, kyunki 3 turns sirf `flip` badalte hain: 0 se 1, waapas 0, aur phir 1. `flip = 1` par aage right end hai, to `ship` right se 4 leta hai. Ab deque 1 2 3 hai. Right se padho to 3 2 1, jo hamari ummeed wali aakhri line hai. Brute force ne isi jawab tak pahunchne ke liye 3 poore reverse kiye. Hamare program ne 1 chhote number ke 3 badlaav kiye.

Choice likhne ka ek saaf tareeka 2 true-ya-false values ko compare karna hai. `flip = 0` ke saath `in x` right jaata hai, aur `flip = 1` ke saath `urgent x` bhi right jaata hai. To "right jao" theek `(cmd == "in") == (flip == 0)` hai. Isi tarah, lena left se tabhi hai jab `(cmd == "ship") == (flip == 0)`. Isse 4 nested `if` hat jaate hain aur unke saath end mix karne ke 4 mauke bhi.

Ab 2 main languages.

**C++: `std::deque<int>`.** `push_front(x)` aur `push_back(x)` jodte hain. `front()` aur `back()` padhte hain. `pop_front()` aur `pop_back()` hataate hain, aur `void` return karte hain, to pehle parcel padho, phir pop karo. Khaali deque par `front()`, `back()` ya pop bulaana undefined behaviour hai. Ye crash kar sakta hai, ya koi random number print kar sakta hai. To har lene se pehle `empty()` check karo. Deque O(1) me `d[k]` bhi deta hai, to aakhri line `k` par ek loop hai, jo `d[k]` ya `d[m - 1 - k]` padhta hai.

**Java: `ArrayDeque<Integer>`.** `addFirst(x)` aur `addLast(x)` jodte hain. `pollFirst()` aur `pollLast()` parcel hata kar return karte hain, ya deque khaali ho to `null`. Line print karne ke liye `iterator()` first se last jaata hai, aur `descendingIterator()` last se first. Wo doosra wala theek wahi hai jo `flip = 1` ko chahiye.

> **Note:** Java ke `ArrayDeque` me har end se lene ke 2 tareeke hain. `pollFirst()` aur `pollLast()` khaali deque par `null` dete hain. `removeFirst()` aur `removeLast()` `NoSuchElementException` phenkte hain. Example 2 par `removeFirst()` wala program doosre command par crash hota hai, jo runtime error hai. `poll` use karo aur `null` check karo.

> **Note:** `ArrayDeque` kabhi `null` store nahi karta: `addFirst(null)` `NullPointerException` phenkta hai. Isiliye `pollFirst()` se aaya `null` safely "khaali" ka matlab de sakta hai. Asli parcel kabhi `null` nahi hota.

Ek aur galat raasta hai, aur wo chupchaap wala hai. Student sahi container, deque, use karta hai, par `turn` ko `reverse(d.begin(), d.end())` likhta hai. Har jawab sahi hai. Par har turn har parcel ko chhoota hai. 10^5 parcels aur 10^5 turns wala test 10^10 swaps karwaata hai, aur wo program hamari machine par lagbhag 6 second chala. Flag wahi kaam O(1) me karta hai.

**Python: `collections.deque`.** `append` aur `appendleft` jodte hain, aur `pop` aur `popleft` lete hain. Khaali deque `if` me false hai, to `if not line` empty check hai. End me `reversed(line)` use right se chalta hai.

**JavaScript aur C.** Dono me deque nahi hai. JavaScript array par `shift()` aur `unshift()` har element hilaate hain, bilkul `vector::erase(begin())` ki tarah. To dono `n + 2q + 2` slots ka array rakhte hain, parcels beech se shuru karte hain, aur 2 indexes, `head` aur `tail`, hilaate hain. Line har end par zyada se zyada `q` badh sakti hai, to array kabhi overflow nahi hota.

## Code likho

Pehle sanity checks:

- Kya `turn` sirf `flip` badalta hai, aur kabhi parcel nahi hilaata?
- `flip = 1` par kya `ship` right end se leta hai aur `in x` left end par jodta hai?
- Kya khaali line se lena `EMPTY` print karta hai, bina crash ke?
- Kya aakhri line us disha me padhi jaati hai jo `flip` kehta hai, aur khaali line ke liye `EMPTY` hai?
- Kya saara output 1 string me jama hokar ek baar print hota hai?

[[code-tabs]]

C++ aur Java programs me same loop hai. Command padho. `in` aur `urgent` ke liye id padho aur 2-booleans-compare wali trick se end chuno. `turn` ke liye `flip` badlo. Lene ke liye pehle khaali line check karo, phir usi tarah end chuno. C++ `ios::sync_with_stdio(false)` ke baad `cin` se padhta hai aur output 1 `string` me jama karta hai. Java `DataInputStream` se bytes padhta hai aur output `StringBuilder` me jama karke ek baar print karta hai. Python aur JavaScript poora input ek saath padhte hain aur end me output lines jodte hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur deque, `flip` aur output dekhte hain.

[[visual:parcel-counter-mix-dry-run]]

Deque 31 52 18 se `flip = 0` ke saath shuru hota hai. `in 60` right end par jaata hai. `ship` left end se 31 leta hai. `urgent 9` left end par jaata hai: 9 52 18 60. Phir `turn` `flip = 1` set karta hai, aur kuch nahi hilta. Ab aage right end hai, to `ship` right se 60 leta hai. `in 44` ko peeche jaana hai, jo ab left end hai: 44 9 52 18. `return` peeche, yaani left end, se leta hai, to 44 print karta hai. Aakhri `ship` right se 18 leta hai. Deque 9 52 hai, aur `flip = 1` ke saath hum use right se padhte hain: 52 9.

**Time complexity:** O(n + q). Har command O(1) hai, aur aakhri line zyada se zyada n + q parcels print karti hai. Brute force O(q · (n + q)) tha.

**Space complexity:** deque ke liye O(n + q).

Dilchasp observations:

- **Turn view ka badlaav hai, data ka nahi.** Jab koi operation sirf ye badalta hai ki hum structure ko kaise padhte hain, to aksar ek flag kaam ki jagah le leta hai.
- **Deque ek saath stack aur queue dono ka kaam karta hai.** Sirf 1 end use karo, to wo stack hai. 1 end par jodo aur doosre se lo, to wo queue hai.
- **2-booleans-compare wali trick cases aadhe kar deti hai.** "Right end" turn ke bina `in` aur turn ke baad `urgent` ke liye ek hi sawaal hai, to 1 comparison dono ka jawab deta hai.

Humne kaise test kiya:

- Brute force ne, har turn par asli `reverse` ke saath, har chhota test check kiya.
- Jin tests me lena jodne se 4 guna zyada hai, wo line ko aksar khaali rakhte hain, to chhoota hua empty check pakadte hain.
- Sirf `ship` wale tests, ya 1 turn ke baad bahut saare `in` aur `return` wale tests, `erase(begin())` wale `vector` ko pakadte hain.
- Lagataar 10^5 turns wala test asli `reverse` ko pakadta hai.
- Jis test me har id 7 hai, wo check karta hai ki program lene aur `EMPTY` lines ko sahi ginta hai, tab bhi jab ids koi ishaara nahi detin.

Aam galtiyan:

- Stack ya queue use karna, to 1 end gayab hai.
- `vector::erase(begin())`, `insert(begin(), x)`, Python list ka `pop(0)` ya JavaScript ka `shift` use karna: sahi, par har ek O(n).
- Har `turn` par container ko reverse karna.
- Java me `removeFirst()` ya `removeLast()`, ya khaali `std::deque` par `front()`, bina empty check ke bulaana.
- `flip = 1` hone par bhi aakhri line left se print karna.

Is chapter ke related problems: `nearest-free-desk` (ek aur "kaunsa container?" sawaal, jahan jawab sorted set hai) aur `min-first-dispatch` (jahan sahi auzaar priority queue hai, deque nahi).

Interview follow-ups:

- **Agar aage se position k wala parcel bhi chahiye to?** C++ `deque` O(1) me `d[k]` deta hai: `flip = 0` par wo `d[k]` hai, aur `flip = 1` par `d[m - 1 - k]`. Java ke `ArrayDeque` me index access nahi hai, to tumhe head index wala apna circular array likhna padega.
- **Agar line ka sirf ek hissa ghume, maan lo pehle k parcels?** Flag ye nahi kar sakta. Tumhe aisa structure chahiye jo sequence ko tod aur jod sake, jaise "reversed" mark wala treap. Wo bahut baad ka topic hai.

**Revision card:** dono ends par jodna aur lena deque hai. Turn 1 flag hai: `flip = 1 - flip`, aur har end ki choice wo flag padhti hai. C++ `std::deque`: `push_front` / `push_back`, `front()` / `back()` padho aur phir pop, `empty()` check ke baad. Java `ArrayDeque`: `addFirst` / `addLast`, `null` check ke saath `pollFirst` / `pollLast`, aur ghumi line print karne ke liye `descendingIterator()`. Stack WA hai, khaali deque par `removeFirst()` RE hai, aur `erase(begin())` ya har turn par asli `reverse` TLE hai.

**Pehle operations ki list banao; jo container un sabko O(1) me kare wahi jawab hai, aur jo wo na kar sake uske liye shayad sirf ek flag chahiye.**
