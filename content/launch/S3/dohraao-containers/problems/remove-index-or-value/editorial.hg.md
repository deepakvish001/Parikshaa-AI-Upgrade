## Samasya

**Numbers ki ek row order me rakho, har `drop-at i` (left se `i`-th number hatao) aur har `drop-value v` (`v` ki sabse left wali copy hatao, agar ho) chalao, aur jo row bachi use print karo, ya `EMPTY`.**

```
Input:
7 6
5 2 7 2 9 3 2
drop-value 2
drop-at 4
drop-value 3
drop-value 8
drop-at 1
drop-value 2

Output:
7 2
```

Row 5 2 7 2 9 3 2 se shuru hoti hai. 1st call sabse left wala 2 hatati hai, to row 5 7 2 9 3 2 hai. 2nd call 4th coupon hatati hai, jo 9 hai: 5 7 2 3 2. 3rd call 3 hatati hai: 5 7 2 2. Kisi coupon par 8 nahi hai, to 4th call kuch nahi karti. 5th call 1st coupon, 5, hatati hai: 7 2 2. Aakhri call sabse left wala 2 hatati hai, aur 7 2 bachta hai.

## Samasya samjho

Ye ek revision problem hai. Statement nahi batata ki kaunsa container lena hai. Use chunna kaam ka hissa hai, isliye statement dheere padhte hain aur theek-theek likhte hain ki row ko kya kya karna aana chahiye.

Statement ko tod kar dekho:

- **Row ka ek order hai, aur order maayne rakhta hai.** Aakhir me hum coupons left se right print karte hain, usi order me jo shuru me tha.
- **Row me repeats hain.** Same number kai coupons par ho sakta hai. Jo container har number ki sirf 1 copy rakhta hai, wo coupons kho deta hai.
- **`drop-at i` ek position batata hai.** Positions 1 se shuru hoti hain aur abhi ki row me gini jaati hain, saare pichhle removals ke baad.
- **`drop-value v` ek number batata hai.** Ye us number wala sirf sabse left coupon hatata hai. Baaki copies rehti hain. Agar kisi coupon par wo number nahi, to kuch nahi hota.
- **Row band ho jaati hai.** Removal ke baad right ka har coupon 1 jagah left khisakta hai. To baad ke coupons ki positions badal jaati hain.

Hal pata nahi, par dhaancha pata hai:

```
read the row -> for each call: find the position to remove, remove it -> print the row
```

> **Note:** Coupons ke numbers chhote hain, 0 se 10^6 tak, aur 5000 coupons ki list ki positions 1 se 5000 hain. To `drop-value 3` jaisi call bilkul ek position jaisi dikhti hai. Input ka shabd batata hai ki wo kya hai. Tumhare code ko dono matlab alag rakhne hain, aur Java me ye jitna dikhta hai usse mushkil hai.

### Input ke sawaal

- Row kitni lambi? **1 se 5000 coupons tak.**
- Kitni calls? **1 se 5000 tak.**
- Kya `drop-at i` hamesha valid hai? **Haan.** Constraints vaada karte hain ki `1 ≤ i ≤` abhi ki length, to `drop-at` aane par row kabhi khaali nahi hoti.
- Kya `drop-value` aisa number bata sakta hai jo row par nahi? **Haan.** Tab kuch nahi badalta.

### Output ke sawaal

- Kitni lines? **Theek 1.**
- Agar har coupon chala gaya? **`EMPTY` print karo.**

Ab kaam pata hai. Chalo tool chunte hain aur hal dhoondhte hain.

## Hal tak pahuncho

**Kaunsa tool, aur kyun.** Chalo row ko jo operations chahiye wo likhte hain, aur 3 containers ko unpar parakhte hain.

Row ko chahiye: order rakhna, repeats rakhna, ek position par hatana, ek value ki pehli copy dhoondhna, aur order me print karna.

- **Ek `set` (C++ `set`, Java `TreeSet`).** Ye numbers ko sorted rakhta hai, row ke order me nahi. Ye har number ki sirf 1 copy bhi rakhta hai. Dono baatein is problem ko turant tod deti hain: row 5 2 7 2 9 3 2 ban jaati 2 3 5 7 9. `multiset` repeats rakhta hai par phir bhi sort karta hai. Rejected.
- **Ek linked list (C++ `list`, Java `LinkedList`).** Node par khade ho to use hatana O(1) hai. Par `drop-at i` ko node tak pahunchne ke liye pehle `i` kadam chalna padta hai, aur `drop-value v` ko `v` milne tak chalna padta hai. To har call waise bhi O(n) hai. Isse koi speed nahi milti, aur ye zyada memory leta hai aur chalne me dheema hai.
- **Ek dynamic array (C++ `vector`, Java `ArrayList`, Python `list`).** Ye order aur repeats rakhta hai. Position `i` par hatane se tail 1 jagah left khisakti hai, jo O(n) hai par bahut tez memory move hai. `v` ki pehli copy dhoondhna left se ek seedha scan hai.

Dynamic array jeetta hai. Ye sabse simple tool hai jo har operation karta hai, aur limits jaan-boojh kar chhoti hain: zyada se zyada 5000 calls, har ek zyada se zyada 5000 steps ki, yaani 2.5 · 10^7 simple steps. Ye C++ aur Java me kuch milliseconds me chalta hai.

> **Note:** Revision problem me ye poochhne ka achha mauka hai ki "mujhe kaunse operations chahiye?", is se pehle ki "main kaunsa container sabse achha jaanta hoon?". Operations likh lo, phir har wo container kaat do jo unme se ek bhi nahi kar sakta. Yahan set "order rakhna" par fail hota hai, aur linked list "position `i` tak tez pahunchna" par. Sirf plain array bachta hai.

Chalo kuch chhote cases haath se hal karte hain aur dekhte hain hamare haath kya karte hain.

**Example 1:** row 5 2 7 2 9 3 2 aur upar ki 6 calls → `7 2`.

**Kyun ye example?** Isme dono tarah ki calls mili hui hain, aur 2 ki 3 copies hain, to ye jaanchta hai ki `drop-value 2` har baar sirf sabse left wali hatata hai. Isme ek `drop-value 8` bhi hai jo miss hota hai, aur ek `drop-at 4` jo ek removal ke baad aata hai, to position nayi row me gini jaani chahiye.

**Example 2:** row 4 4 4, phir `drop-value 4`, `drop-at 2`, `drop-value 4` → `EMPTY`.

**Kyun ye example?** Har coupon par same number hai. Jo `drop-value` saari copies hata de, wo 1st call par hi row khaali kar dega aur phir `drop-at 2` par fail hoga. Ek baar me 1 copy hatane se 4 4 bachta hai, phir 4, phir kuch nahi, to hum `EMPTY` print karte hain.

**Example 3:** row 2 3 1 3 2, phir `drop-value 3`, `drop-at 3`, `drop-value 2` → `1 2`.

**Kyun ye example?** Yahan values itni chhoti hain ki positions ban sakti hain. `drop-value 3` ko number 3 hatana hai, jo position 2 par baitha hai. Jo program 3 ko position samjhe, wo uski jagah index 3 wala coupon hata deta hai. 2 matlab alag rows tak le jaate hain, aur unme se sirf 1 sahi hai.

Hamare haathon ne kya kiya? `drop-at i` ke liye humne left se `i` coupons gine aur wo wala nikaala. `drop-value v` ke liye humne left se pehla `v` dhoondha, aur phir wo wala nikaala. To dono calls ek hi step par khatam hoti hain: **1 jaani hui position wala coupon hatao.** Farq sirf itna hai ki position kaise milti hai.

Observations:

- `drop-at i` position seedhe deta hai. 0-based index ke roop me ye `i − 1` hai.
- `drop-value v` position left se scan ke baad deta hai: `v` ki pehli copy ka index, ya "nahi mila".
- Position pata hone ke baad dono calls ka removal same hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hamein pakka bharosa ho. Har call ke liye ek bilkul nayi row banao jo us 1 coupon ko chhod de jise hatana hai.

```
for each call:
    if drop-at i: new = every coupon except the one at index i - 1
    else:         new = every coupon, but skip the first one equal to v
    row = new
print row, or EMPTY
```

Ye saaf sahi hai, kyunki ye statement ke shabdon ko follow karta hai. Ye har call par O(n) leta hai aur har baar nayi list banata hai, to kul O(n · q). In limits ke saath ye Python me bhi theek hai. Ise hum chhote tests par asli solution jaanchne ke liye rakhte hain.

### Optimal

Optimal solution wahi idea hai bina copy ke: dynamic array se usi jagah hatao. Worst case me time ab bhi har call O(n) hai, kyunki tail ko khisakna padta hai. Par upar humne dekha ki in operations ke saath "position `i` par hatao" ke liye koi aam container isse behtar nahi karta, aur chhoti limits batati hain ki har call O(n) hi irada hai.

**C++: `vector<int>`.** `drop-at i` ke liye `a.erase(a.begin() + (i - 1))` call karo. `drop-value v` ke liye pehli copy `auto it = find(a.begin(), a.end(), v)` se dhoondho. Agar `it != a.end()`, to `a.erase(it)` call karo. Agar ye `end()` hai, kuch mat karo; `erase(end())` undefined behaviour hai aur crash kar sakta hai.

**Java: `ArrayList<Integer>`.** Is problem ka jaal yahin rehta hai. `ArrayList` ke paas `remove` naam ke 2 methods hain:

- `remove(int index)` us index wala element hatata hai.
- `remove(Object o)` `o` ke barabar pehla element hatata hai.

Java argument ke type se method chunta hai. Ek `int` `remove(int index)` se bilkul match karta hai, to `int v` ke saath `list.remove(v)` **index** se hatata hai, value se nahi. Value se hatane ke liye ek object do: `list.remove(Integer.valueOf(v))`. Ya index khud `int idx = list.indexOf(v)` se dhoondho aur phir `idx >= 0` hone par `list.remove(idx)` call karo. Reference 2nd tareeka karta hai: tab dono calls `remove(int index)` par khatam hoti hain, aur kuch bhi kismat par nahi chhoota.

Ab 3 lalchaane wale galat raaste dekhte hain.

**Galat raasta 1: Java me `list.remove(v)`.** Ye bina warning compile hota hai, aur sahi dikhta hai. Ise Example 3 par chalao. Row 2 3 1 3 2 hai aur call `drop-value 3` hai. Code `remove(3)` call karta hai, jo index 3 hatata hai. Wo 4th coupon hai, 3 ki 2nd copy, aur row 2 3 1 2 ban jaati hai. **Lekin ye galat jawab deta hai!** Sahi row 2 1 3 2 hai. Uske baad 2 rows alag raaste jaati hain, aur program 1 2 ki jagah 2 3 print karta hai. Isse bura bhi ho sakta hai: Example 1 me 4 coupons ki row par call `drop-value 8` `remove(8)` call karti hai, aur index 8 hai hi nahi. Java `IndexOutOfBoundsException` phenkta hai, aur judge runtime error dikhata hai.

> **Note:** Type se chunne wali yahi baat `List<Integer>` ko kai jagah maarti hai. `int` ke saath `list.remove(i)` index se hatata hai; `list.remove((Integer) v)` ya `list.remove(Integer.valueOf(v))` value se hatata hai. `list.indexOf(v)` aur `list.contains(v)` ek `Object` lete hain, to wo safe hain. Jab bhi numbers ki list par `remove` call karo, ruk kar poochho ki tumhara matlab kaunsa `remove` tha.

**Galat raasta 2: C++ me erase-remove idiom.** Bahut log `a.erase(remove(a.begin(), a.end(), v), a.end())` ko "vector se value hatane ka tareeka" ki tarah seekhte hain. Ye `v` ki **har** copy hatata hai. Ise Example 1 par chalao. 1st call, `drop-value 2`, 2 ki teeno 3 copies hata deti hai, aur row 5 7 2 9 3 2 ki jagah 5 7 9 3 ban jaati hai. Baaki calls phir galat row par chalti hain, aur program 7 2 ki jagah 7 9 print karta hai. Fix hai `find` plus 1 `erase`, jo pehli copy par ruk jaata hai.

**Galat raasta 3: bhool jaana ki positions 1 se shuru hoti hain.** Input sabse left coupon ke liye `drop-at 1` kehta hai. Arrays index 0 se shuru hote hain. Agar code `i` ko hi index maan le, to `drop-at 1` 2nd coupon hatata hai, aur `n` coupons ki row par `drop-at n` aisa index maangta hai jo hai hi nahi. Python me ye `IndexError` deta hai. Hamesha ek baar, padhte hi, badlo: `index = i − 1`.

Chalo plan ko Example 1 par haath se jaanchte hain, 0-based indexes ke saath. Row 5 2 7 2 9 3 2. `drop-value 2`: pehla 2 index 1 par hai; use hatao → 5 7 2 9 3 2. `drop-at 4`: index 3, 9 → 5 7 2 3 2. `drop-value 3`: index 3 → 5 7 2 2. `drop-value 8`: nahi mila, kuch nahi. `drop-at 1`: index 0, 5 → 7 2 2. `drop-value 2`: index 1 → 7 2. Ye expected output se milta hai.

**Python: `list`.** `a.pop(i - 1)` position se hatata hai. `a.index(v)` `v` ka pehla index deta hai par `v` na ho to `ValueError` deta hai, isliye reference pehle `v in a` jaanchta hai. (`a.remove(v)` bhi sirf pehli copy hatata hai aur yahan theek hai; `v` na ho to ye bhi `ValueError` deta hai.)

**JavaScript: `Array`.** `a.splice(i - 1, 1)` ek index par 1 element hatata hai, aur `v` na ho to `a.indexOf(v)` −1 deta hai. `delete a[i]` mat use karo: ye ek chhed chhod deta hai aur row band nahi karta.

**C: ek plain array.** Removal tail ka 1 jagah left `memmove` hai aur length 1 kam hoti hai.

## Code likho

Plan saaf hai to code chhota hai. Pehle sanity checks:

- Kya har `drop-at i` theek ek baar index `i − 1` me badla jaata hai?
- Kya `drop-value` sirf pehli copy hatata hai, aur value na ho to kuch nahi karta?
- C++ me kya `erase` kabhi `end()` ke saath call nahi hota?
- Java me kya value se har remove ek object deta hai, ya `indexOf` se hokar jaata hai?
- Kya row khaali hone par `EMPTY` print hota hai?

[[code-tabs]]

C++ aur Java code ka loop same hai: call aur number padho, use position me badlo, aur wo 1 element hatao. C++ me position `x − 1` se ya `find` se aati hai, aur `erase` use hatata hai. Java me position `x − 1` se ya `indexOf` se aati hai, aur kyunki dono `int` values hain, `remove(int index)` bilkul wahi method hai jo hamein chahiye. Dono aakhir me row 1 string me print karte hain, C++ me `to_string` se aur Java me `StringBuilder` se bani.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur row ko badalte dekhte hain.

[[visual:remove-dry-run]]

Row 7 coupons se shuru hoti hai. Call 1 pehla 2 index 1 par paati hai aur use hatati hai, to 6 coupons bachte hain. Call 2 position 4 ko index 3 me badalti hai aur 9 hatati hai. Call 3 3 ko index 3 par paati hai aur hatati hai. Call 4 8 dhoondhti hai, nahi paati, aur kuch nahi badalti. Call 5 index 0, yaani 5, hatati hai. Call 6 pehla 2 index 1 par paati hai aur hatati hai, aur row 7 2 print hoti hai.

**Time complexity:** worst case me O(n · q). Har call zyada se zyada row ka 1 scan aur tail ka 1 shift karti hai, dono O(n). `n, q ≤ 5000` ke saath ye zyada se zyada lagbhag 2.5 · 10^7 steps hai.

**Space complexity:** row ke liye O(n).

Dilchasp baatein:

- **Pehle operations ka naam lo, phir container chuno.** Order, repeats aur position se removal ek plain dynamic array ki taraf ishaara karte hain.
- **2 tarah ka removal, 1 aakhri step.** Search se value ko position me badlo, aur dono calls "index par hatao" par khatam hoti hain.
- **Java me argument ka type method chunta hai.** `remove(int)` aur `remove(Object)` code me ek jaise dikhte hain aur bahut alag kaam karte hain.

Humne kaise test kiya:

- Brute force, jo har call par row dobara banata hai, ne saare chhote tests jaanche.
- Lambi rows par 0 se 6 tak ki values wale tests values ko hamesha positions jaisa dikhate hain, jo Java ka `list.remove(v)` pakadta hai.
- Bahut repeats wale tests erase-remove idiom pakadte hain, jo har copy hatata hai.
- `drop-at 1` aur aakhri position wale `drop-at` ke tests 1 se shuru hone wala index pakadte hain.
- Row par na hone wali badi values ke tests jaanchte hain ki missing value kuch nahi badalti.

Aam galtiyan:

- Java me value matlab ho tab `int` ke saath `list.remove(v)` call karna.
- Jab sirf 1 copy jaani ho tab erase-remove idiom use karna.
- `end()` jaanche bina `erase(find(...))` call karna.
- 1-based position ko 0-based index ki tarah use karna.
- Set chunna, jo row ko sort karta hai aur uske repeats gira deta hai.
- `EMPTY` print karna bhool jaana.

Is chapter ke related problems: `parcel-counter-mix` (commands ka ek aur mix jahan container operations se chunna padta hai) aur `boxed-id-match` (Java ka ek aur jaal jahan number ka type code ka kaam badal deta hai).

Interview follow-ups:

- **Agar `drop-value` ko sabse right wali copy hatani ho?** Right se scan karo: C++ me reverse iterators par `find`, Java me `lastIndexOf`. Removal step same hai.
- **Agar `n` aur `q` 2 · 10^5 hote?** Har call O(n) bahut dheema ho jaata. `drop-value` value se uski positions ke sorted set tak ka map use kar sakta hai, aur `drop-at` ko "`i`-th zinda element" chahiye, jo original positions par Fenwick tree O(log n) me deta hai.
- **Agar `insert-at i v` bhi hota?** Chhoti limits ke liye dynamic array ab bhi chalta hai: C++ me `a.insert(a.begin() + (i − 1), v)` aur Java me `list.add(i − 1, v)`.
- **Agar hamein sirf ek value ki saari copies hatani hon?** Tab C++ me erase-remove idiom aur Java me `list.removeIf(w -> w == v)` bilkul sahi hain.

**Revision card:** order aur repeats wali row, position ya value se removal: dynamic array use karo. `drop-value v` ko pehli copy ke index me badlo (C++ me `find`, Java me `indexOf`) aur wo 1 index hatao; `drop-at i` ko index `i − 1` me badlo. Java me `remove(int)` index se hai aur `remove(Integer.valueOf(v))` value se; C++ me erase-remove idiom har copy hatata hai.

**Numbers ki list par remove call karne se pehle zor se bolo ki tum position hata rahe ho ya value.**
