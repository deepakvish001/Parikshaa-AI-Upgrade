## Samasya

**`n` daily profits ki ek fixed list par har sawaal `l r` ke liye `l..r` me sabse kam profit wala pehla din aur `l..r` me sabse zyada profit wala aakhri din print karo.**

```
Input:
8 5
5 -2 7 -2 7 3 7 0
1 8
3 5
6 6
1 3
4 8

Output:
2 7
4 5
6 6
2 3
4 7
```

Saare 8 dinon me sabse kam profit -2 hai, days 2 aur 4 par; unme pehla day 2 hai. Sabse zyada profit 7 hai, days 3, 5 aur 7 par; unme aakhri day 7 hai. To 1st line `2 7` hai. Days 3 se 5 me 7, -2, 7 hain: sabse kam day 4 par aur aakhri 7 day 5 par. Akela day 6 sabse kam bhi hai aur sabse zyada bhi. Days 1 se 3 me 5, -2, 7 hain: day 2 aur day 3. Days 4 se 8 me -2, 7, 3, 7, 0 hain: day 4 aur day 7.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Din 1 se gine jaate hain.** Day 1 record ka 1st number hai. Zyadatar languages array ki jagahein 0 se ginti hain, to hum kam se kam ek baar convert karenge.
- **Jawab poore record ka din hai.** Agar sawaal days 3 se 5 cover karta hai aur sabse kam unme se 2nd din hai, to jawab day 4 hai, 2 nahi.
- **Barabari 2 alag tareekon se tootti hai.** Sabse kam profit ke liye hume **pehla** din chahiye; sabse zyada ke liye **aakhri** din. Dono ke liye ek hi niyam bug hai.
- **`l`, `r` ke barabar ho sakta hai.** Tab range me 1 din hai, aur wahi din dono jawab hai.
- **Profits negative ho sakte hain.** Sabse kam profit 0 se neeche ho sakta hai, aur poori range ghaate ki ho sakti hai.
- **Record kabhi nahi badalta.** Saare sawaal unhi `n` numbers ke baare me hain.

Hal pata nahi, par dhaancha pata hai:

```
read the profits -> for each question: look at days l..r, pick the first lowest and the last highest -> print 2 days
```

> **Note:** Algorithm chunne se pehle limits ko guna karo. Yahan `n ≤ 2000` aur `q ≤ 2000` hai. Har sawaal ke har din ko dekhna zyada se zyada `2000 · 2000 = 4 · 10^6` steps leta hai, jo kuch milliseconds hai. To simple plan kaafi tez hai, aur problem asal me barabari aur ranges ko sahi rakhne ke baare me hai.

### Input ke sawaal

- Kitne din aur sawaal? **Dono 2000 tak.**
- Profit kitna bada? **-10^9 se 10^9 tak.** `int` ise rakhta hai. Hum profits ko sirf compare karte hain; kabhi jodte nahi, to kuch overflow nahi hota.
- Kya `l ≤ r` hamesha sach hai? **Haan, aur `1 ≤ l ≤ r ≤ n`.** Har range me kam se kam 1 din hai.

### Output ke sawaal

- Kitni lines? **Theek `q`, har sawaal ki 1**, har ek me 2 day numbers.
- Kya 2 din kisi bhi order me ho sakte hain? **Haan.** Sabse kam wala sabse zyada wale ke baad aa sakta hai, jaise neeche `3 2` me. Hum hamesha pehle sabse kam wale ka din print karte hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** profits 5, -2, 7, -2, 7, 3, 7, 0 aur upar ke 5 sawaal → `2 7`, `4 5`, `6 6`, `2 3`, `4 7`.

**Kyun ye example?** Sabse kam value -2 do baar aati hai aur sabse zyada value 7 kul 3 baar, to dono barabari ke niyam test hote hain. Sawaal `3 5` me aakhri 7 theek day `r` par baitha hai, to jo hal 1 din pehle ruk jaata hai wo pakda jaata hai. Sawaal `6 6` me ek hi din hai.

**Example 2:** profits 9, 9, 9, 9 aur sawaal `1 4`, `2 3` → `1 4` aur `2 3`.

**Kyun ye example?** Har din sabse kam bhi hai aur sabse zyada bhi. Pehla sabse kam day `l` hai aur aakhri sabse zyada day `r`, to 2 jawab jitna ho sake door hain. Jis hal me dono ke liye same barabari ka niyam hai wo same din do baar print karta hai.

**Example 3:** profits -1000000000, 1000000000, -1000000000 aur sawaal `1 3`, `2 3` → `1 2` aur `3 2`.

**Kyun ye example?** Ye sabse extreme allowed profits use karta hai. `2 3` me sabse kam day 3 par hai aur sabse zyada day 2 par, to line ka 1st number 2nd se bada hai. Jo hal 2 dinon ko sort karta hai, ya range ke andar ki positions print karta hai, wo fail hota hai.

Humne haath se kya kiya? Har sawaal ke liye humne nazar days `l` se `r` tak ek baar ghumaayi. Humne ab tak ki sabse kam value aur uska din rakha, aur wo din sirf tab badla jab kuch **sakht roop se kam** dikha. Humne sabse zyada value aur uska din rakha, aur wo din har baar badla jab kuch **kam se kam utna hi zyada** dikha. Aakhir me humne 2 din bata diye.

Observations:

- "Pehla sabse kam" matlab: sirf `<` par badlo. Baad me aayi barabar value pehle wale din ko nahi badalti.
- "Aakhri sabse zyada" matlab: `≥` par badlo. Baad me aayi barabar value badalti hai, to aakhri copy jeetti hai.
- Har sawaal ko apni range par 1 chakkar chahiye. Wo zyada se zyada 2000 steps hai, aur sawaal zyada se zyada 2000 hain.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho, statement ke shabdon ko seedha follow karke.

```
for each question (l, r):
    low  = min of profit[d] for d in l..r
    high = max of profit[d] for d in l..r
    first = the smallest d in l..r with profit[d] == low
    last  = the largest d in l..r with profit[d] == high
    print first, last
```

Ye saaf sahi hai. Ye range par 4 chakkar lagata hai, to har sawaal lagbhag `4 · (r - l + 1)` steps leta hai. Worst case me ye `4 · 2000 · 2000 = 1.6 · 10^7` steps hai. Python me bhi ye ek second se kaafi kam me chalta hai. To yahan brute force bilkul dheema nahi hai. Hum phir bhi ise checker ki tarah rakhte hain, kyunki ye niyamon ka sabse seedha roop hai.

### Optimal

Kyunki seedha chakkar kaafi tez hai, "optimal" hal ka bound bhi wahi O(n · q) hai. Hum code sudhaarte hain: har sawaal par 1 library call, barabari library sambhalti hai. Ye chapter isi ke baare me hai ki wo calls theek theek kya lautati hain.

**C++ me iske liye 3 calls hain.**

- `min_element(first, last)` `[first, last)` ke **pehle** sabse chhote element ka iterator deta hai.
- `max_element(first, last)` **pehle** sabse bade element ka iterator deta hai.
- `minmax_element(first, last)` ek pair deta hai: **pehla** sabse chhota aur **aakhri** sabse bada.

3rd wali barabari theek waise todti hai jaise hamara sawaal chahta hai. Ye is problem ka sanyog nahi; standard library `minmax_element` ko aise hi define karti hai. To 1 call 1 sawaal ka jawab deti hai:

```cpp
auto [lo, hi] = minmax_element(a.begin() + l - 1, a.begin() + r);
int p = lo - a.begin() + 1;    // day of the first lowest
int t = hi - a.begin() + 1;    // day of the last highest
```

Day `d` index `d - 1` par rakha hai. To days `l..r` `a.begin() + l - 1` se shuru hote hain. End iterator ko hamare chahe aakhri din se **1 aage** point karna chahiye, aur day `r` index `r - 1` par hai, to end `a.begin() + r` hai. Iterator ko wapas din banane ke liye index paane ke liye `a.begin()` ghatao, aur 1 jodo.

Ab lalchane wala galat mod. Kai log `min_element` aur `max_element` achhe se jaante hain aur seedhi jodi likhte hain:

```cpp
auto lo = min_element(a.begin() + l - 1, a.begin() + r);
auto hi = max_element(a.begin() + l - 1, a.begin() + r);
```

Pehli line sahi hai: `min_element` pehla sabse chhota deta hai. Doosri line ko Example 1, sawaal `1 8` par chalao. Sabse zyada profit 7 hai, days 3, 5 aur 7 par. `max_element` unme se **pehla** lautata hai, day 3. Code `2 3` print karta hai. **Lekin ye galat jawab deta hai!** Sawaal sabse zyada profit wala aakhri din poochhta hai, jo day 7 hai. `max_element` aur `minmax_element` theek maximum ki barabari par alag hain.

> **Note:** 3 calls ke barabari ke niyam yaad rakho. `min_element`: pehla sabse chhota. `max_element`: pehla sabse bada. `minmax_element`: pehla sabse chhota **aur aakhri sabse bada**. Agar `minmax_element` ke bina aakhri sabse bada chahiye, to range ulti search karo: `max_element(make_reverse_iterator(end), make_reverse_iterator(begin))`, aur result ko `.base() - 1` se wapas badlo.

2nd mashhoor galti range ka end hai. Library ranges half-open hain: `[first, last)` `first` ko shaamil karta hai aur `last` ko chhodta hai. Koi sochta hai "range day `r` par khatam hoti hai, jo index `r - 1` hai" aur end me `a.begin() + r - 1` deta hai. Tab day `r` kabhi dekha hi nahi jaata. Example 1, sawaal `3 5` me range sirf days 3 aur 4 reh jaati hai: profits 7 aur -2. Ab sabse zyada day 3 par hai, aur code `4 5` ki jagah `4 3` print karta hai. Ye bug kai tests par chhup jaata hai, kyunki extremes aksar day `r` par nahi hote, aur 1 din ki range khaali hai par sanyog se apna start lauta deti hai.

> **Note:** 0-based array me days `l..r` (1-based) ke liye iterator range `a.begin() + l - 1` se `a.begin() + r` tak hai. Range ki length `r - l + 1` hai, aur `(a.begin() + r) - (a.begin() + l - 1)` theek wahi hai. Length ko aise check karna zyadatar off-by-one galtiyan pakad leta hai.

**Java me arrays ke liye `min_element` nahi hai.** Usme `Collections.min` aur `Collections.max` hain, jo kisi bhi `Collection` par chalte hain aur **value** lautate hain, position nahi. Position ke liye hum unhe `List` methods ke saath milaate hain:

```java
List<Integer> sub = list.subList(l - 1, r);   // days l..r, a view, no copy
Integer mn = Collections.min(sub);
Integer mx = Collections.max(sub);
int p = l + sub.indexOf(mn);       // indexOf: first copy
int t = l + sub.lastIndexOf(mx);   // lastIndexOf: last copy
```

`subList(from, to)` bhi half-open hai: `from` shaamil, `to` bahar. To days `l..r` `subList(l - 1, r)` hain, C++ iterators wale hi numbers ki jodi. `indexOf` kisi value ka pehla index lautata hai aur `lastIndexOf` aakhri, jo hamare 2 barabari ke niyamon se match karta hai.

Yahan ek 3rd jaal hai, aur wo Java wala hai. `subList` par `indexOf` **view** ki shuruaat se ginta hai, poori list ki shuruaat se nahi. View ka index 0 day `l` hai. Agar code `sub.indexOf(mn) + 1` print karta hai, to wo range ke andar ki jagah print karta hai. Example 1, sawaal `3 5` par view 7, -2, 7 hai. Sabse kam view index 1 par hai aur aakhri sabse zyada view index 2 par, to wo code `2 3` print karta hai, jabki sahi jawab `4 5` hai. Fix hai `l` jodna: view index `k` day `l + k` hai. `l = 1` wale har sawaal par ye bug dikhta nahi, isiliye jaldi ke tests se nikal jaata hai.

> **Note:** `indexOf` aur `lastIndexOf` `equals` se compare karte hain, to wo `Integer` values par sahi chalte hain. Par agar tum `List<Integer>` par apna loop likho, to 2 elements ko kabhi `==` se compare mat karo. `==` objects compare karta hai, aur Java same `Integer` object sirf -128 se 127 tak ki values ke liye dobara use karta hai. 1000 jaise profit ke liye `sub.get(k) == mx` values barabar hone par bhi false ho sakta hai. `.equals` use karo, ya pehle `int` me unbox karo.

`Arrays.stream(a, l - 1, r).min()` kyun nahi? Ye sirf value deta hai, din nahi, aur 2000 sawaalon me se har ek ke liye stream shuru karna seedhe loop ke mukable dheema hai. CP me seedhe loops aur list par `Collections` calls zyada safe choice hain.

**Python.** Slice `s = a[l - 1:r]` days `l..r` rakhta hai, aur `s[k]` day `l + k` hai. `min(s)` aur `max(s)` values dete hain. `s.index(mn)` sabse kam ka pehla index deta hai, to din `l + s.index(mn)` hai. Python lists me `lastIndexOf` nahi hai, to hum ulta slice search karte hain: `s[::-1].index(mx)` day `r` se peeche ginta hai, aur din `r - s[::-1].index(mx)` hai. Ye sab interpreter ke andar C me chalte hain, to 2000 dinon ke 2000 sawaal second ke ek hisse me ho jaate hain.

**C aur JavaScript.** Dono me min-ya-max-position wali call nahi hai, to dono hamare haath wale hal ka 1 chakkar wala walk karte hain: dono jawabon ke liye day `l` se shuru karo, phir har agle din `d` ke liye sabse kam wala din badlo agar `profit[d] < profit[lowest]` aur sabse zyada wala din badlo agar `profit[d] >= profit[highest]`. `<` aur `>=` hi 2 barabari ke niyam hain.

In limits par ye sab har sawaal O(r - l + 1) hai, aur kul O(n · q). Agar `n` aur `q` dono 10^5 hote, to `n · q = 10^10` bahut dheema hota, aur hume aisa structure chahiye hota jo har sawaal O(1) ya O(log n) me jawab de, jaise sparse table. Wo course me aage aata hai; yahan simple call hi sahi tool hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya days `l..r` ki range index `l - 1` se shuru hoti hai aur index `r` par khatam, day `r` se 1 aage?
- Kya sabse kam **pehli** copy hai aur sabse zyada **aakhri** copy?
- C++ me kya sabse zyada ke liye `minmax_element` hai, `max_element` nahi?
- Java me kya `subList` index me `l` joda gaya?
- Kya print hue numbers poore record ke din hain, 1 se gine hue?
- Kya saara output jama karke ek baar print hota hai?

[[code-tabs]]

C++ code profits ko `vector<int>` me padhta hai, aur har sawaal ke liye days `l..r` ki iterator range par `minmax_element` ki 1 call karta hai, phir dono iterators ko day numbers me badalta hai. Java code profits ko `ArrayList<Integer>` me rakhta hai, har sawaal ke liye `subList` view leta hai, aur `Collections.min`, `Collections.max`, `indexOf` aur `lastIndexOf` use karta hai. Dono output ko 1 buffer, `string` ya `StringBuilder`, me jama karke ek baar print karte hain. Python version jawab list `out` me rakhta hai aur aakhir me join karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur har sawaal ko apne 2 din dhoondhte dekhte hain.

[[visual:stall-dry-run]]

Sawaal `1 8`: sabse kam -2 hai aur pehli baar day 2 par aata hai; sabse zyada 7 hai aur aakhri baar day 7 par. Sawaal `3 5`: sabse kam -2 day 4 par hai, aur aakhri 7 day 5 par. Sawaal `6 6`: day 6 dono hai. Sawaal `1 3`: sabse kam -2 day 2 par aur sabse zyada 7 day 3 par. Sawaal `4 8`: sabse kam -2 day 4 par aur aakhri 7 day 7 par. Output `2 7`, `4 5`, `6 6`, `2 3`, `4 7` hai.

**Time complexity:** O(n · q). Har sawaal apni range par constant baar chalta hai, aur range me zyada se zyada `n` din hain. `n = q = 2000` ke saath ye 4 · 10^6 steps ka kuch guna hai, C++ me kuch milliseconds aur Python me ek second se kaafi kam.

**Space complexity:** profits ke liye O(n). Java me `subList` ek view hai aur kuch copy nahi karta; Python slice har sawaal par zyada se zyada `n` values copy karta hai, jo turant baad free ho jaati hain.

Dilchasp baatein:

- **Chatur structure ki taraf bhaagne se pehle limits guna karo.** `4 · 10^6` steps ko sparse table nahi chahiye.
- **`minmax_element` sirf `min_element` plus `max_element` nahi hai.** Maximum ke liye ye aakhri copy lautata hai.
- **Half-open ranges har jagah hain.** Iterators, `subList` aur Python slices sab apna end chhodte hain, to days `l..r` hamesha `l - 1` se `r` hain.
- **View ke andar ki positions list ki positions nahi hain.** View ki shuruaat wapas jodo.

Humne kaise test kiya:

- Brute force ne, jo pehle values aur phir din dhoondhta hai, har chhota test check kiya.
- Jin tests me sabse zyada value kai baar aati hai, wo `max_element` pakadte hain.
- Chadhte profits wale tests, jahan sabse zyada hamesha day `r` par hai, 1 din pehle rukne wala end iterator pakadte hain.
- Jin tests me lagbhag har sawaal me `l > 1` hai, wo bina `l` jode print hue `subList` indexes pakadte hain.
- Jin tests me har profit barabar hai, wo check karte hain ki jawab theek `l` aur `r` hain.
- ±10^9 wale profits ke tests check karte hain ki values bina dikkat padhi aur compare hoti hain.

Aam galtiyan:

- Aakhri sabse bada poochha ho tab `max_element` use karna.
- Days `l..r` ke end me `a.begin() + r - 1` dena.
- Record ke din ki jagah range ke andar ka index print karna.
- 1 se gine din ki jagah 0-based indexes print karna.
- Haath se likhe Java loop me `Integer` objects ko `==` se compare karna.

Is chapter ke related problems: `festival-total-sum` (range par ek aur library call, `accumulate`, jahan jaal total ka type hai) aur `range-count-sorted` (kai range sawaal, par jahan limits sorting aur binary search par majboor karti hain).

Interview follow-ups:

- **Agar `n` aur `q` 10^5 hon?** Tab O(n · q) bahut dheema hai. Sparse table O(n log n) taiyaari ke baad "`l..r` me sabse kam value" O(1) me deta hai, aur wo value ke saath din bhi rakh sakta hai, minimum ki barabari par pehla din aur maximum ki barabari par baad wala din chunte hue.
- **Agar ulta, aakhri sabse kam aur pehla sabse zyada chahiye?** Barabari ke niyam palto: sabse kam ke liye `≤` par aur sabse zyada ke liye `>` par badlo. C++ me aakhri sabse kam ke liye reverse iterators ke saath `min_element` call karo, aur pehle sabse zyada ke liye seedha `max_element`.
- **Agar har sawaal ke baad record 1 din badhta hai?** `vector` average O(1) me `push_back` kar sakta hai, aur har sawaal ka walk waisa hi rehta hai. Newest din par khatam hone wali range ka jawab bhi har din aate hi update rakha ja sakta hai.
- **Agar har sawaal sabse zyada aur sabse kam profit ka farak poochhe?** Wo `10^9 - (-10^9) = 2 · 10^9` tak ja sakta hai, jo 32-bit `int` me nahi aata. C++ me `long long` aur Java me `long` use karo.

**Revision card:** days `l..r` par "minimum ki pehli position aur maximum ki aakhri position" ke liye C++ `minmax_element(a.begin() + l - 1, a.begin() + r)` use karo aur har index me 1 jodo. Java me `sub = list.subList(l - 1, r)` lo, phir `l + sub.indexOf(Collections.min(sub))` aur `l + sub.lastIndexOf(Collections.max(sub))`. `n · q ≤ 4 · 10^6` ke saath ye simple walk kaafi hai. `max_element` ke pehla sabse bada dene, 1 kam wale end iterator, aur view ke andar ke indexes se bacho.

**Pehle limits check karo, phir library ko range par chalne do: minmax_element pehla sabse kam aur aakhri sabse zyada deta hai, bas range day r se 1 aage khatam honi chahiye.**
