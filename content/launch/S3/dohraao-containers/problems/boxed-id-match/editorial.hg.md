## Samasya

**`n` ids wali 2 lists hain, list A aur list B, aur 1 list ke andar koi id repeat nahi hoti. 2 numbers print karo: kitni positions `i` par `A[i] = B[i]` hai, aur A ki kitni ids B me kahin bhi aati hain.**

```
Input:
5
4021 77 5310 902 66
902 77 5310 15 4021

Output:
2 4
```

Positions 2 aur 3 par dono lists me same id hai, 77 aur 5310, to pehla number 2 hai. A ki ids me se 4021, 77, 5310 aur 902 B me kahin na kahin hain, aur 66 nahi hai, to doosra number 4 hai.

## Samasya samjho

Ye ek revision problem hai, to statement container ka naam nahi leta. Ye bahut aasaan dikhta hai, aur yahi khatra hai: 2 chhote sawaal hain, aur har ek ka apna jaal hai.

> **Note:** 2 sawaalon ko 2 alag kaam ki tarah padho. Pehla kaam **same position par 2 values** compare karta hai. Doosra kaam bahut saari values ke liye poochhta hai **"kya ye value us list me hai?"**. Inhe alag auzaar chahiye, aur jo ek hi loop dono ko ek hi tarah karne ki koshish kare, wo ek ko galat kar deta hai.

Statement ko tod kar dekho:

- **Pehla number** 1 se `n` tak un positions `i` ko ginta hai jahan 2 lists me same id hai. Sirf same position ginti hai.
- **Doosra number** A ki un ids ko ginta hai jo B me kisi bhi position par aati hain, same ya koi aur.
- **List ke andar ids repeat nahi hotin.** To A ki har id B me zyada se zyada ek baar milti hai, aur doosra number zyada se zyada `n` hai.

Hal ka dhaancha:

```
same  = number of i with A[i] == B[i]
found = number of i with A[i] somewhere in B
print same, found
```

### Input ke sawaal

- Lists kitni lambi hain? **Har ek me 1 se 7 · 10^4 ids.**
- Ids kitni badi hain? **1 se 10^9.** Ye 32-bit `int` me aa jaati hain, aur hum unhe jodte nahi, to yahan overflow ki chinta nahi.
- Kya 1 list ki 2 alag positions par same id ho sakti hai? **Nahi.** Isse doosri ginti simple rehti hai.

### Output ke sawaal

- 2 integers wali 1 line, 1 space se alag. Dono 0 ho sakte hain, aur dono zyada se zyada `n` hain.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** upar wala sample → `2 4`.

**Kyun ye example?** Barabar positions wali ids 77 aur 5310 hain. Ek chhoti hai aur ek badi. Jaise hum dekhenge, jo Java program `Integer` objects ko `==` se compare karta hai, wo 77 ginta hai par 5310 chhod deta hai, aur `1 4` print karta hai.

**Example 2:** A = `7`, B = `7` → `1 1`.

**Kyun ye example?** Sabse chhota case: 1 id, dono lists me same, to dono ginti 1 hain.

**Example 3:** A = `1 2 3`, B = `4 5 6` → `0 0`.

**Kyun ye example?** Koi id share hi nahi hoti, to dono ginti 0 hain. Ye check karta hai ki program galti se kuch nahi ginta.

Hamare haathon ne kya kiya? Pehle number ke liye humne 2 lists ko ek ke upar ek rakha aur columns me neeche chale. Doosre number ke liye humne A ki har id li aur B me use dhoondha. 5 ids ke saath hamari aankhon ne jaldi dhoondh liya. 7 · 10^4 ids ke saath "B me dhoondhna" hi mehenga hissa hai.

Observations:

- Pehle number ko same index par 2 lists ke 1 pass ke alawa kuch nahi chahiye.
- Doosra number `n` baar ek hi sawaal poochhta hai: "kya `A[i]` B me hai?" Ye membership test hai, aur module ne hume theek iske liye ek container diya.
- Doosre number ko positions ki bilkul parwah nahi. To uske liye hum B ko reorder kar sakte hain ya kisi aur container me copy kar sakte hain. Pehle number ke liye kuch bhi hilaana mana hai.

### Kaunsa auzaar aur kyun

Pehle number ko sirf 2 lists chahiye. Doosre number ko B me tez membership chahiye. Chalo 3 candidates compare karte hain, B se banaane ki keemat aur 1 sawaal ki keemat se.

| Tool for B | build | 1 question "is x in B?" | total for n questions |
|---|---|---|---|
| the plain list, searched from the start | nothing | O(n) | O(n^2) |
| a sorted copy and binary search | O(n log n) | O(log n) | O(n log n) |
| a hash set (`unordered_set` / `HashSet`) | O(n) on average | O(1) on average | O(n) on average |

Chalo 7 · 10^4 ids ke liye 3 rows par andaazan numbers lagaate hain. Saadi list ko 4.9 · 10^9 comparisons tak chahiye. Sorted copy ko sort ke liye lagbhag 7 · 10^4 · 17 comparisons chahiye aur utne hi sawaalon ke liye, kul milaakar lagbhag 2.4 · 10^6. Hash set ko lagbhag 1.4 · 10^5 hash operations chahiye. Aakhri 2 rows dono limit ke kaafi andar hain; pehli row nahi.

Saadi list 7 · 10^4 ids ke liye bahut dheemi hai, jaise hum naapenge. Sorted copy theek hai, aur C reference wahi use karta hai, kyunki C me hash set nahi hai. Hash set sabse simple hai: B ki har id use ek baar daalo, aur har sawaal 1 lookup hai. Shabd **copy** par dhyaan do: hum ek copy ko sort ya hash karte hain, aur pehle number ke liye 2 original lists ko unke order me rakhte hain.

### Brute force

Seedha program dono sawaalon ka jawab loops se deta hai, bina container ke.

```
same = 0, found = 0
for i in 0 .. n-1:
    if A[i] == B[i]: same += 1
    for j in 0 .. n-1:
        if A[i] == B[j]: found += 1; break
```

Ye saaf taur par sahi hai. Pehla `if` position check karta hai, aur andar ka loop B ki har jagah check karta hai, id milte hi rukta hai. Par ye O(n^2) hai. Sabse bura case tab hai jab A ki koi id B me nahi: tab andar ka loop kabhi jaldi nahi rukta. 7 · 10^4 ids ke saath ye 4.9 · 10^9 comparisons hain. Iska hamara C++ version aise test par lagbhag 1.7 second chala, 1 second ki limit ke upar. Phir bhi chhote tests ke liye ye achha checker hai.

### Optimal

B se ek hash set `inb` banao, phir 1 pass karo:

```
inb = set of all ids in B
for i in 0 .. n-1:
    if A[i] == B[i]: same += 1
    if A[i] in inb:  found += 1
```

Ye sahi kyun hai? Pehla `if` pehle number ki definition hi hai. Doosre ke liye, `A[i] in inb` theek tab true hai jab `A[i]` B ki ids me se ek ho, kyunki `inb` me B ki har id hai aur kuch nahi. A ki ids repeat nahi hotin, to har gini gayi id ek baar gini jaati hai. Set banaane me O(n) lagta hai aur har sawaal average O(1) hai, to total O(n) hai.

Kya 1 set dono sawaalon ka jawab de sakta hai? Chalo try karte hain. Agar hum B ke (position, id) pairs ek set me daalein, to "kya (i, A[i]) usme hai?" pehle sawaal ka jawab deta hai. Par ye `A[i] == B[i]` likhne ka bas ek dheema tareeka hai, jo 2 arrays ke saath pehle se O(1) hai. Baat ye hai ki har auzaar ko us kaam me lagao jisme wo achha hai: positions ke liye arrays, aur membership ke liye set.

Ab Java me lalchaane wala galat raasta. Student dono lists `List<Integer>` me padhta hai, kyunki wo collections me numbers aise hi rakhta hai, aur pehli ginti aise likhta hai:

```java
if (a.get(i) == b.get(i)) same++;
```

Chalo ise Example 1 par chalaate hain. Position 2 par dono lists me 77 hai, aur test kehta hai "barabar". Position 3 par dono me 5310 hai, aur test kehta hai "barabar nahi". To program `1 4` print karta hai. **Lekin ye galat jawab deta hai!** Sahi pehla number 2 hai. Ids barabar hain, par program ne dekha nahi.

Kyun? `a.get(i)` ek `Integer` return karta hai, jo object hai, saada number nahi. 2 objects ke liye `==` poochhta hai "kya ye memory me **same object** hain?", ye nahi ki "kya inme same value hai?". Jab Java `int` ko `Integer` me badalta hai (ise boxing kehte hain), to wo `Integer.valueOf` use karta hai. Wo method -128 se 127 tak har value ke liye 1 shared object rakhta hai, aur baaki har value ke liye **naya** object banata hai. To 77 ki 2 copies same shared object hain, aur `==` sanyog se haan kehta hai. 5310 ki 2 copies 2 alag objects hain, aur `==` na kehta hai.

Tum ise 4 lines me dekh sakte ho:

```java
Integer x = 127, y = 127;
System.out.println(x == y);        // true: 1 shared cached object
Integer p = 128, q = 128;
System.out.println(p == q);        // false: 2 different objects
System.out.println(p.equals(q));   // true: same value
```

Isiliye ye bug haath se dhoondhna itna mushkil hai. Student program ko 5, 7 aur 12 jaise chhote numbers par try karta hai, sab match hota hai, aur program bhej diya jaata hai. Is problem me asli ids 10^9 tak jaati hain, to lagbhag har barabar pair cache ke bahar hai. Jis test me saari `n` seats apni id rakhti hain, wahan program `n` ki jagah 0 ke kareeb pehla number print kar sakta hai.

> **Note:** Java me 2 `Integer` (ya `Long`) objects ko kabhi `==` se compare mat karo. `a.get(i).equals(b.get(i))` use karo, ya pehle unbox karo: `a.get(i).intValue() == b.get(i).intValue()`, ya ids ko shuru se `int[]` me rakho. Bug chhote test numbers par chhupa rehta hai, kyunki -128 se 127 cached hain, aur sirf asli data par dikhta hai.

Us program ki doosri ginti ka kya? Wo `HashSet<Integer>.contains` use karti hai, aur `HashSet` andar `hashCode` aur `equals` se compare karta hai. To set wala hissa sahi hai. Jaal sirf haath se likhe `==` me hai. C++ me aisa koi jaal nahi: `vector<int>` me saade numbers hain, aur 2 `int` values par `==` hamesha values compare karta hai.

Ye raha doosra galat raasta, aur ye un C++ programmers ko lagta hai jo sorted-list wali trick jaante hain. Wo A aur B ko sort karte hain, phir common ids ginne ke liye dono par 2 pointers chalaate hain. Wo hissa sahi hai aur O(n log n) hai. Phir usi program me wo **sorted** arrays par `A[i] == B[i]` ginte hain. Example 1 par sorted A 66 77 902 4021 5310 hai aur sorted B 15 77 902 4021 5310, to 4 positions match hoti hain aur program `4 4` print karta hai. Sort ne ids hila di, to position ab seat ka matlab nahi rakhti.

> **Note:** `sort` jo container use diya jaaye use badal deta hai. Agar kisi sawaal ko ab bhi original order chahiye, to ya to sort se pehle uska jawab do, ya ek copy sort karo. Ye `std::sort`, `Arrays.sort` aur Python ke `list.sort()` ke liye sach hai. Python ka `sorted(x)` nayi list return karta hai aur `x` ko waisa hi chhodta hai.

Ab 2 main languages detail me.

**C++: `vector<int>` aur `unordered_set<int>`.** Dono lists vectors me padho. Set banaane se pehle `inb.reserve(2 * n + 1)` karo, taaki wo badhte hue rehash na kare. Phir pehli ginti ke liye `a[i] == b[i]` aur doosri ke liye `inb.count(a[i])`. `set<int>` bhi kaam karta hai, har sawaal par O(log n). `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` ke baad `cin` se 1.4 · 10^5 numbers padhna tez hai.

**Java: `int[]` aur `HashSet<Integer>`.** Dono lists `int[]` arrays me padho, taaki `a[i] == b[i]` values compare kare. Har `b[i]` ko `HashSet<Integer>` me daalo; autoboxing `add` aur `contains` ke andar hoti hai, aur set `equals` use karta hai, jo safe hai. Input ke liye `DataInputStream` par chhota haath se likha reader `Scanner` se kaafi tez numbers padhta hai.

**Python: `set`.** `set(b)` set banata hai, aur `x in inb` sawaal hai. 2 `int` values par Python ka `==` values compare karta hai. Par Python me Java wale jaal ka apna roop hai: `is` objects compare karta hai, aur CPython sirf chhote numbers ke objects share karta hai, to badi ids par `a[i] is b[i]` fail hota hai. `==` use karo.

**JavaScript: `Set`.** Numbers `===` se value se compare hote hain, aur `has` ke saath `new Set(b)` membership ka jawab deta hai. 10^9 tak ki ids JavaScript number me exact hain.

**C: ek sorted copy.** C me hash set nahi hai, to reference B ki copy banata hai, copy ko `qsort` se sort karta hai, aur har `A[i]` ke liye `bsearch` bulaata hai. Positions original arrays par compare hoti hain.

## Code likho

Pehle sanity checks:

- Kya ids saade numbers ki tarah compare ho rahi hain (C++ `int`, Java `int[]`), ya agar objects hain to `equals` se?
- Kya pehli ginti lists ke original order par li gayi hai?
- Kya membership test set (ya sorted copy) use karta hai, B par walk nahi?
- Kya dono ginti 0 se shuru hoti hain, aur kya output 2 numbers wali 1 line hai?

[[code-tabs]]

C++ me 2 ginti `long long` me aur Java me `long` me rakhi gayi hain. Wo zyada se zyada 7 · 10^4 hain, to `int` bhi theek hota; chauda type bas kuch nahi khaata aur chinta ki 1 cheez hata deta hai. Java ek chhoti string ke 1 `System.out.print` se print karta hai, to yahan `StringBuilder` ki zaroorat nahi.

C++ aur Java programs 2 lists ko saade `int` ke arrays me padhte hain, B se hash set banate hain, aur phir 1 loop chalaate hain jo dono ginti update karta hai. Python version `set` ke saath yahi karta hai, aur jawab ki line list `out` me jodta hai, jo end me print hoti hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dono ginti dekhte hain.

[[visual:boxed-id-match-dry-run]]

Pehle B se set banta hai: {902, 77, 5310, 15, 4021}. Position 1 par 4021 aur 902 alag hain, par 4021 set me hai, to `found` 1 ho jaata hai. Position 2 par dono lists me 77 hai: `same` 1 ho jaata hai, aur 77 set me hai, to `found` 2 ho jaata hai. Position 3 par dono me 5310 hai: `same` 2 aur `found` 3 ho jaata hai. Position 4 par 902 aur 15 alag hain, aur 902 set me hai: `found` 4 ho jaata hai. Position 5 par 66 set me nahi hai, to kuch nahi badalta. Output `2 4` hai.

**Time complexity:** average O(n): set banaana O(n) hai, aur loop har position par 1 comparison aur 1 lookup karta hai. Sorted copy ke saath ye O(n log n) hai. Brute force O(n^2) tha.

**Space complexity:** lists aur set ke liye O(n).

Dilchasp observations:

- **"Same position" aur "kahin bhi" alag sawaal hain.** Pehle ko order chahiye; doosre ko nahi, to wo set ya sorted copy use kar sakta hai.
- **`==` ka matlab values aur objects ke liye alag hai.** C++ me aur Java `int` ke liye ye values compare karta hai. Java `Integer`, `Long` aur `String` ke liye ye references compare karta hai.
- **Integer cache bug ko chhupa deta hai.** 127 tak ki ids wale tests pass hote hain, to hamesha badi values se bhi test karo.
- **Set jaan-boojhkar order phenk deta hai.** Yahi use "kya wo hai?" ke liye tez banata hai, aur yahi wajah hai ki wo "kya wo same jagah hai?" ka jawab nahi de sakta.

Humne kaise test kiya:

- Brute force ne, apne saade nested loops ke saath, har chhota test check kiya.
- 100 se 160 tak ki ids wale tests, theek cache limit ke aas-paas, 127 ke upar kuch barabar positions ke saath `Integer` par `==` pakadte hain.
- Jin tests me B shuffle kiya hua A hai, unme saari ids milti hain par kam positions barabar hain, aur wo sort ke baad positions ginne wale program ko pakadte hain.
- Lagbhag 7 · 10^4 ids aur bina kisi shared id wale 2 tests brute force ka andar wala loop poora chalwaate hain, jo nested loops ko pakadta hai.
- Jis test me B theek A hai, wo check karta hai ki dono ginti `n` tak pahunch sakti hain.

Aam galtiyan:

- Java me 2 `Integer` objects ko `==` se compare karna.
- A ki har id ke liye B ko loop (ya `list.contains`, `std::find`, Python ka `x in list`) se dhoondhna.
- Lists ko in place sort karke phir positions compare karna.
- Python me `==` ki jagah `is` use karna.

Is chapter ke related problems: `token-lookup-trap` (ek aur Java boxing jaal: `get` se aaye `null` ka unboxing) aur `merged-distinct-list` (ek aur kaam jahan set ya sorted copy jawab tay karti hai).

Interview follow-ups:

- **Agar ids list ke andar repeat ho sakein, aur hum ginein ki A ki har id B me kitni baar match ho sakti hai?** Set ki jagah B ka count map use karo, aur har `A[i]` ke liye agar uska count 0 se upar hai to usme se 1 lo.
- **Kya yahi jaal doosre types ke liye bhi hai?** Haan. `Long` me -128 se 127 tak wahi cache hai. `==` se compare kiye gaye `String` objects tabhi barabar hain jab wo same object hon, to input se padhe gaye 2 barabar naam aksar alag compare hote hain. Java me objects ke liye hamesha `equals` use karo.
- **Agar memory tight ho aur lists pehle se sorted hon to?** Tab 2 pointers bina extra memory ke O(n) me common ids ginte hain, par pehli ginti tab original order se aani chahiye, to use padhte waqt hi karna hoga.

**Revision card:** "same position" `a[i] == b[i]` ke saath 1 pass hai; "B me kahin bhi" B ka hash set (`unordered_set<int>`, `HashSet<Integer>`) ya binary search ke saath sorted copy hai. Java me ids `int[]` me rakho ya `Integer` ko `equals` se compare karo: ids 127 paar karte hi `Integer` par `==` WA hai. Nested loops TLE hain, aur in-place sort ke baad positions ginna WA hai.

**Values compare karo, boxes nahi, aur positions wale har sawaal ke liye original order bachaao.**
