## Samasya

**Ek board par bids hain, aur ek hi bid us par kai baar ho sakti hai. `q` lines process karo: `add x` board par `x` ki 1 bid daalta hai, `remove x` `x` ki 1 copy hatata hai (wo hamesha hoti hai), aur `extremes` sabse chhoti aur sabse badi bid print karta hai, ya `EMPTY`.**

```
Input:
8
add 1500
add 1200
add 1500
extremes
remove 1500
extremes
remove 1200
extremes

Output:
1200 1500
1200 1500
1500 1500
```

2 traders ne 1500 ki bid lagayi. Jab unme se 1 hat jata hai, doosri 1500 abhi bhi board par hai, to sabse badi bid 1500 hi rehti hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Board ek **multiset** hai: wo har copy rakhta hai. `remove x` theek 1 copy hatata hai, `x` ki har bid nahi.

Statement ko tod kar dekho:

- **`add x`**: `x` ki 1 copy aur.
- **`remove x`**: 1 copy kam. Statement wada karta hai ki copy wahan hai.
- **`extremes`**: board ki sabse chhoti aur sabse badi bid, `min max` ki tarah. 1 bid ho to dono same number hain. Khaali board `EMPTY` print karta hai.

Hal ka dhaancha:

```
bids -> a sorted container that keeps copies -> first and last element
```

### Input ke sawaal

- Kitni lines? **1 se 4 · 10^4.**
- Bid kitni badi? **1 se 10^9.** Ye `int` me aa jaati hai; hum bids sirf compare karte hain.
- Kya `remove` aisi bid bata sakta hai jo wahan nahi hai? **Nahi.** Hume use sambhalna nahi padta.

### Output ke sawaal

- Har `extremes` ke liye ek line, order me. Kam se kam 1 hai.

## Hal tak pahuncho

Chalo kuch boards haath se chalaate hain.

**Example 1:** upar wala sample → `1200 1500`, `1200 1500`, `1500 1500`.

**Kyun ye example?** 1500 board par 2 baar hai aur 1 copy hatti hai. Jo bhi program copies bhool jata hai wo 2nd line par `1200 1200` print karta hai.

**Example 2:** `extremes`, `add 7`, `extremes` → `EMPTY`, `7 7`.

**Kyun ye example?** Khaali board, phir 1 bid wala board, jahan sabse chhoti aur sabse badi ek hi bid hai.

**Example 3:** `add 5`, `add 5`, `remove 5`, `remove 5`, `extremes` → `EMPTY`.

**Kyun ye example?** 2 copies aati hain aur 2 copies jaati hain. Aakhir me board sach me khaali hona chahiye.

Observations:

- Hume ek aise sorted collection ke 2 kinare chahiye jo har waqt badalta hai. Sorted container dono kinare O(1) ya O(log n) me deta hai.
- Container ko copies ginni chahiye. Simple `set` / `TreeSet` har value ek baar rakhta hai, to wo nahi kar sakta.

### Brute force

Har bid ek list me rakho. `add` append karta hai, `remove` 1 milta hua item hatata hai, aur `extremes` list me min aur max ke liye scan karta hai.

```
add x:    list.append(x)
remove x: list.remove(x)        // removes 1 copy
extremes: print min(list), max(list), or EMPTY
```

Ye sahi hai. Par har `extremes` O(n) ka hai. Board par 2 · 10^4 bids aur phir 2 · 10^4 `extremes` lines ke saath ye lagbhag 8 · 10^8 element visits hain, Python me kai seconds.

### Optimal

Aisa sorted container use karo jo copies rakhe.

```
board = empty sorted multiset
add x:    insert x
remove x: remove 1 copy of x
extremes: print the first and the last element, or EMPTY
```

Har badlaav O(log n) hai, aur dono kinare C++ me O(1) aur Java me O(log n). Poora program O(q log q) hai.

- **C++:** `multiset<int> board;`. `board.insert(x)` ek copy jodta hai. `*board.begin()` sabse chhoti hai aur `*board.rbegin()` sabse badi. 1 copy hatane ke liye likho `board.erase(board.find(x));`: `find` 1 copy ka iterator deta hai, aur iterator erase karna theek wahi element hatata hai.
- **Java:** multiset nahi hai, to `TreeMap<Integer, Integer> board` use karo, bid se uski copies ki ginti tak. `board.merge(x, 1, Integer::sum)` ek copy jodta hai. Hatane ke liye ginti padho: agar wo 1 hai to key `remove(x)` karo, warna `put(x, c - 1)`. `firstKey()` aur `lastKey()` kinare hain, kyunki key tabhi tak rehti hai jab tak uski copy hai.

Ab lalchaane wala galat mod, C++ me. `multiset` me `erase(x)` hai, to student likhta hai `board.erase(1500)`. **Lekin ye galat jawab deta hai!** Value ke saath `erase` us value ki **har** copy hatata hai aur batata hai kitni hatayin. Example 1 me board 1200, 1500, 1500 sirf 1200 ban jata hai, aur 2nd line `1200 1200` print karti hai.

> **Note:** `multiset` par `erase(value)` saari copies hatata hai, aur `erase(iterator)` 1. 1 copy hatane ke liye likho `erase(find(x))`. Ye tabhi karo jab `x` pakka wahan ho, kyunki missing value ke liye `find` `end()` lautata hai, aur `end()` erase karna undefined behaviour hai.

Isi galti ka Java roop hai `TreeSet<Integer>` uthana. Set har value ek baar rakhta hai, to 2nd `add 1500` kuch nahi badalta. Phir `remove 1500` akeli 1500 hata deta hai, aur 2nd line phir `1200 1200` print karti hai.

> **Note:** Java "count map" hi standard multiset hai: `TreeMap<value, count>`. Jab key ki ginti 0 ho jaaye to key delete karo. Warna `firstKey` aur `lastKey` aisi bid lauta denge jo ab board par nahi hai.

Chalo example 1 par count map check karte hain. 3 adds ke baad wo {1200: 1, 1500: 2} hai, to kinare 1200 aur 1500 hain. `remove 1500` use {1200: 1, 1500: 1} bana deta hai; kinare nahi badalte. `remove 1200` key 1200 hata deta hai, to map {1500: 1} hai aur dono kinare 1500 hain.

## Code likho

Pehle sanity checks:

- Kya `remove` theek 1 copy hatata hai?
- Kya 1 bid wala board wo bid 2 baar print karta hai?
- Kya khaali board `EMPTY` print karta hai?

[[code-tabs]]

C++ `erase(find(x))` ke saath `multiset<int>` use karta hai. Java `TreeMap` count map use karta hai. Python me sorted container nahi hai, to wo ek count dictionary aur 2 heaps rakhta hai: sabse chhoti bid ke liye min-heap aur sabse badi ke liye max-heap (values negate karke). Jis heap top ki ginti 0 ho gayi, wo tabhi pop hota hai jab koi `extremes` line use dekhti hai. C aur JavaScript pehle saari lines padhte hain, alag bids ek baar sort karte hain, aur ginti Fenwick tree me rakhte hain.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain. Dekho copies aate jaate har bid ki ginti kaise badalti hai.

[[visual:board-dry-run]]

**Time complexity:** O(q log q): har insert aur har removal O(log q) hai, aur kinare saste hain. Brute force O(q · n) tha.

**Space complexity:** board ki bids ke liye O(q).

Dilchasp observations:

- **Sorted container ke 2 kinare muft hain.** `begin()` aur `rbegin()`, ya `firstKey()` aur `lastKey()`, ko search nahi chahiye.
- **Jab copies maayne rakhti hain, value se nahi, iterator se hatao.** Yahi ek line multiset ko set se alag karti hai.
- **Count map bhes badla hua multiset hai.** Jab ek hi bid kai baar aaye to ye memory bhi kam leta hai.

Aam galtiyan:

- `multiset::erase(x)`, jo har copy hata deta hai.
- `TreeSet` ya `set`, jo kabhi 2nd copy store nahi karta.
- Java map me ginti 0 wali key chhod dena, to hati hui bid bhi kinare ki tarah dikhti hai.

Is chapter ke related problems: `ticket-multiset-ops` (aur multiset calls: count, 1 copy erase, saari copies erase) aur `window-max-multiset` (sliding window par wahi 2 kinare).

Interview follow-ups:

- **Agar `remove x` aisi bid bata sake jo wahan nahi hai?** C++ me check karo `auto it = board.find(x); if (it != board.end()) board.erase(it);`. Java me `board.get(x)` use karo aur `null` ho to chhod do.
- **Agar hume 2nd sabse badi bid bhi chahiye?** C++ me `rbegin()` se 1 kadam peeche jao. Java me `lastKey()` ki ginti dekho: agar wo 2 ya zyada hai, to wahi jawab bhi hai; warna `lowerKey(lastKey())` use karo.

**Revision card:** repeats wale badalte board ki sabse chhoti aur sabse badi bid: C++ `multiset` `erase(find(x))` ke saath, Java `TreeMap<Integer, Integer>` count map `firstKey` / `lastKey` ke saath. O(q log q). `erase(x)` saari copies hatata hai (WA), `TreeSet` copies kho deta hai (WA), har baar min aur max ke liye scan bahut dheema hai (TLE).

**Multiset par erase(find(x)) 1 copy hatata hai; erase(x) sab hata deta hai.**
