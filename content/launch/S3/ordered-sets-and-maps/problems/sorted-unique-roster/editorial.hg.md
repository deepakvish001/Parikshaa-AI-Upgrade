## Samasya

**Coach Harpreet ki notebook me `q` lines aati hain: `add name` jab koi player aata hai, `drop name` jab koi player jata hai, aur `show` jab wo roster padh kar sunati hai. Har `show` ke liye abhi maujood naam dictionary order me print karo, ya `EMPTY`.**

```
Input:
9
add riya
add aman
add kabir
show
drop aman
add riya
drop zoya
add bela
show

Output:
aman kabir riya
bela kabir riya
```

Riya 2 baar hello bolti hai par wo 1 hi player hai. Zoya kabhi aayi hi nahi, to uska `drop` kuch nahi badalta.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Roster naamon ka ek **set** hai: koi naam ya to us par hai ya nahi. Jo naam pehle se hai use add karna, ya jo naam nahi hai use drop karna, roster ko waisa hi chhod deta hai.

Statement ko tod kar dekho:

- **`add name`**: naam roster par daalo agar wo abhi tak nahi hai.
- **`drop name`**: naam hatao agar wo hai.
- **`show`**: roster ka har naam print karo, sabse chhota pehle, single spaces se alag. Khaali roster `EMPTY` print karta hai.

Hal ka dhaancha:

```
operations -> a set that stays sorted -> walk it from smallest to largest on show
```

### Input ke sawaal

- Kitne operations? **1 se 5 · 10^4.**
- Naam kya hai? **1 se 10 lowercase letters.** Dictionary order letter by letter compare karta hai, aur koi naam har us lambe naam se pehle aata hai jiski wo shuruaat hai: `ab` < `abc` < `b`.
- Shows kitna print kar sakte hain? **Kul milakar zyada se zyada 5 · 10^4 naam**, to print karna kabhi dheema hissa nahi hai.

### Output ke sawaal

- Har `show` ke liye ek line, order me. Kam se kam 1 `show` hai.

## Hal tak pahuncho

Chalo kuch notebooks haath se chalaate hain.

**Example 1:** upar wala sample → `aman kabir riya`, phir `bela kabir riya`.

**Kyun ye example?** Naam riya, aman, kabir ke order me aate hain, jo sorted nahi hai. Isme ek dohraya hua `add` aur ek aise insaan ka `drop` bhi hai jo wahan nahi hai.

**Example 2:** `show`, `add om`, `drop om`, `show` → `EMPTY`, `EMPTY`.

**Kyun ye example?** Roster shuru me khaali hai aur aakhir me phir khaali. Dono shows ko shabd `EMPTY` print karna hai, khaali line nahi.

**Example 3:** `add abc`, `add ab`, `add b`, `add abcd`, `show` → `ab abc abcd b`.

**Kyun ye example?** Ye prefixes ke saath dictionary order jaanchta hai. `b` sabse chhota naam hai par aakhir me aata hai, kyunki pehle letter par `a` < `b`.

Observations:

- Hume ek saath 2 cheezein chahiye: "har naam ek baar" aur "hamesha sorted". Hash set pehli deta hai, doosri nahi.
- Har `show` se pehle naamon ko dobara sort karna chal jayega, par ordered set unhe har badlaav par O(log n) me hamesha sorted rakhta hai.

### Brute force

Naamon ko ek simple list me rakho. `add` par list chalo aur naam missing ho tabhi append karo. `drop` par list chalo aur mile to hatao. `show` par ek copy sort karo aur print karo.

```
for each operation:
    add x:  if x not in list: list.append(x)
    drop x: if x in list: list.remove(x)
    show:   print sorted(list) or EMPTY
```

Ye sahi hai. Har `add` ya `drop` me list chalne ki keemat O(n) hai, to poori notebook O(q · n) plus sorts hai. 5 · 10^4 operations ke saath worst case me ye lagbhag 10^9 steps hai.

### Optimal

Ordered set use karo. Ye ek balanced binary search tree hai: insert, erase aur find O(log n) hain, aur iske upar loop keys ko sabse chhoti se sabse badi tak visit karta hai.

```
roster = empty ordered set
for each operation:
    add x:  roster.insert(x)     // does nothing if x is there
    drop x: roster.erase(x)      // does nothing if x is missing
    show:   print the roster in order, or EMPTY
```

- **C++:** `set<string> roster;`. `roster.insert(name)` naya naam add karta hai aur repeat ko ignore karta hai. `roster.erase(name)` batata hai kitne hataye, 0 ya 1, aur missing naam par kabhi crash nahi karta. Set par range `for` loop sorted order me chalta hai, kyunki `string` dictionary order me compare hoti hai.
- **Java:** `TreeSet<String> roster = new TreeSet<>();`. `add` repeat par `false` lautata hai, `remove` missing naam par `false` lautata hai. For-each loop, ya `String.join(" ", roster)`, ise `compareTo` order me chalta hai.

Ab lalchaane wala galat mod. Student jaanta hai ki set repeats hata deta hai, aur Java me dimaag me pehla set `HashSet` aata hai, ya `LinkedHashSet` kyunki wo "stable" order deta hai. **Lekin ye galat jawab deta hai!** `LinkedHashSet` insertion ka order rakhta hai, to example 1 `riya aman kabir` print karta hai. C++ `unordered_set` bhi behtar nahi: uska loop order hash buckets se aata hai, jinka alphabet se koi lena dena nahi. GCC ke saath example 1 ne `kabir aman riya` print kiya.

> **Note:** "Koi repeat nahi" aur "sorted" do alag waade hain. Hash sets sirf pehla dete hain. `set` / `TreeSet` dono dete hain, average O(1) ki jagah har operation O(log n) par.

Doosra galat mod missing naam ka hai. Python me `roster.remove(name)` `KeyError` raise karta hai jab naam wahan nahi hota, to program `drop zoya` par runtime error ke saath ruk jata hai. `discard` use karo, jo missing naam par kuch nahi karta. C++ `erase(key)` aur Java `remove` pehle se safe hain.

> **Note:** Remove method call karne se pehle jaano ki wo aisi key ke saath kya karta hai jo wahan nahi hai. C++ `set::erase(key)` 0 lautata hai, Java `remove` `false` lautata hai, Python `discard` chup rehta hai, aur Python `remove` `KeyError` raise karta hai.

## Code likho

Pehle sanity checks:

- Kya dohraya hua `add` 1 hi copy rakhta hai?
- Kya missing naam ka `drop` sab kuch waisa hi chhodta hai, bina crash ke?
- Kya khaali roster `EMPTY` print karta hai?

[[code-tabs]]

C++ `set<string>` aur Java `TreeSet<String>` use karte hain, to naam poore time sorted rehte hain. Python aur JavaScript ki standard library me sorted set nahi hai. Wo ek simple set rakhte hain aur sirf `show` par use sort karte hain. Yahan ye theek hai, kyunki `show` wo saare naam waise bhi print karta hai. C pehle saare operations padhta hai, alag naamon ko ek baar sort karta hai, aur har naam ka present flag ek Fenwick tree me rakhta hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain. Har line ke baad roster dekho aur print hui 2 lines bhi.

[[visual:roster-dry-run]]

**Time complexity:** badlaavon ke liye O(q log q), kyunki zyada se zyada q naamon wale tree par har `insert` ya `erase` O(log q) hai. Har `show` apne print kiye naamon ki keemat bhi deta hai, kul milakar zyada se zyada 5 · 10^4. Brute force O(q · n) tha.

**Space complexity:** set ke naamon ke liye O(q).

Dilchasp observations:

- **Ordered set ek sorted list hai jo sorted hi rehti hai.** Tum kabhi sort call nahi karte; tree har badlaav ke baad order bana kar rakhta hai.
- **String order dictionary order hai.** `ab` < `abc` kyunki prefix pehle aata hai, aur `abcd` < `b` kyunki pehle letters alag hain.
- **Safe removes ek check bachaate hain.** `erase` ya `discard` ke saath pehle "kya wo hai?" poochhne ki zaroorat nahi.

Aam galtiyan:

- `HashSet`, `LinkedHashSet` ya `unordered_set` print karna, jinka order sorted nahi hai.
- Aise naam par Python `set.remove` call karna jo missing ho sakta hai.
- `EMPTY` ki jagah khaali line print karna.

Is chapter ke related problems: `ticket-multiset-ops` (wahi operations, par ek naam list par ek se zyada baar ho sakta hai) aur `top-and-bottom-board` (sirf sabse chhoti aur sabse badi value chahiye).

Interview follow-ups:

- **Agar `show k` ko sirf pehle k naam print karne hon?** k naamon ke baad loop rok do. Set pehle se sorted hai, to iski keemat O(k) hai.
- **Agar naam pehle length se, phir alphabet se print hon?** Set ko comparator do: C++ me `operator()` wala struct, Java me `new TreeSet<>(Comparator.comparing(String::length).thenComparing(s -> s))`.

**Revision card:** add, drop aur sorted show wala roster: `set<string>` / `TreeSet<String>`, har badlaav O(log n), loop order me print karta hai. Insertion order (`LinkedHashSet`) aur hash order (`unordered_set`) WA dete hain; missing naam par Python `remove` RE deta hai.

**Jab "koi repeat nahi" aur "order me" dono saath chahiye, set ya TreeSet uthao.**
