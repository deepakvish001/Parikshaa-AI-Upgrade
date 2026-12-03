## Samasya

**`n` shelf labels diye gaye hain, jo negative, 0, bahut bade ya repeat ho sakte hain. Wo sabse chhota positive integer print karo jo labels me se koi nahi hai.**

```
Input:
7
5 3 7 1 3 -4 2

Output:
4
```

Positive labels 1, 2, 3, 5 aur 7 hain (3 do baar use hua hai). Label -4 nahi ginta, kyunki wo positive nahi hai. 1, 2 aur 3 le liye gaye hain, to pehla khaali number 4 hai.

Ye problem dekhne me ek chhoti si search lagti hai. Asal me ye is baat ka sabak hai ki input array ko hi uski apni notebook kaise banaya jaye. Ant tak tumhare paas 3 chalte hue solutions honge, ek proof ki sabse achha solution sahi kyun hai, aur un galtiyon ki list jo isse tod deti hain.

## Samasya samjho

Chalo seedha solution par nahi kudte. Pehle task ko waise padhte hain jaise Neha padhegi, aur phir tab tak sawaal puchhte hain jab tak kuch bhi dhundhla na rahe. Is tarah ke system se galtiyan kam hoti hain.

Neha Lucknow ke ek bade school ka store room sambhalti hai. Uske paas labels ka dher hai. Kuch kachra hain: 0, negative numbers, croron wale numbers. Kuch repeat hote hain. Use **pehla khaali positive number** chahiye. Wo 1 dekhti hai, phir 2, phir 3, aur pehle us number par ruk jaati hai jise koi shelf use nahi karti.

> **Note:** Interview me code likhne se pehle apne sawaal puchho. Sawaal sasste hote hain. 20 minute coding ke baad pakdi gayi galat assumption sasti nahi hoti. Sawaal zor se bolo, har jawab board par likho, aur interviewer dekhega ki tum method se kaam karte ho.

Chalo statement ko uske hisson me todte hain aur key words ko bold me chinhit karte hain.

- **Input** `n` integers ki list hai, yaani labels. Wo negative, 0, bahut bade aur repeat ho sakte hain.
- **Output** 1 integer hai.
- **"Smallest"** ka matlab hai ki hame khaali numbers me se minimum chahiye, koi bhi khaali number nahi.
- **"Positive"** ka matlab hai 1 ya usse zyada. Ye zaroori hai: 0 aur negatives kisi bhi taraf se kabhi nahi ginte. Wo kisi number ko bharte nahi, aur wo kabhi jawab bhi nahi hote.
- **"Not one of the labels"** ka matlab hai ki number tab khaali hai jab koi shelf use na rakhe. Kitni shelves use rakhti hain, isse farak nahi padta.

Solution ka dhaancha ye raha, bina jaane ki use kaise dhoondhna hai:

```
read n and the n labels -> find the first k = 1, 2, 3, ... that is not a label -> print k
```

Ye dhaancha khud ek sahi program hai. Beech wale step ko tez kaise karna hai, ye hame abhi nahi pata. Par hame input (integers ki list), output (1 integer) aur idea (1 se upar chalte jao) pata hai.

Jo function hame likhna hai wo aisa dikhta hai:

```
function firstFreeShelf(a, n) { return k }   // a has n integers, k is 1 or more
```

Ab sawaal. Ek chhota sawaal poora solution badal sakta hai, isliye hum sab puchhte hain.

### Input ke sawaal

**Kya list khaali ho sakti hai?** Nahi. Statement kehta hai `1 ≤ n`. Kam se kam 1 shelf hamesha hai. (Agar khaali ho sakti, to jawab 1 hota. Hum use phir bhi handle kar lete, par zaroorat nahi hai.)

**Zyada se zyada kitne labels hain?** `10^5`. Isse pata chalta hai ki hame kitna tez hona hai. Loop ke andar loop `10^10` steps deta hai, jo bahut dheema hai. Hame lagbhag `n` ya `n log n` steps chahiye.

**Kya label 0 ho sakta hai?** Haan. Aur 0 positive **nahi** hai, to wo us number ko kabhi nahi rokta jo hum dhoondh rahe hain.

**Kya label negative ho sakta hai?** Haan, `-10^9` tak. Is problem ke liye negative label kachra hai.

**Label kitna bada ho sakta hai?** `10^9` tak. Dono sire 32-bit `int` me aate hain (limit lagbhag 2.1 · 10^9 hai), to har label padhne ke liye `int` kaafi hai.

**Kya label repeat ho sakta hai?** Haan. Repeat 2 nahi, sirf 1 number use karta hai. Label ki 2nd copy kuch nahi badalti.

**Kya labels sorted hain?** Nahi. Wo kisi bhi order me aate hain. Sorted hote tab bhi kachra aur repeats plain binary search ko chalne nahi dete; ye hum Variant 3 me dekhenge.

**Kya mujhe labels ko unke original order me rakhna hai?** Statement labels wapas nahi maangta. Hum sirf 1 number print karte hain. To array ko idhar-udhar karne ki hame azaadi hai. Ye ek jawab sabse achhe solution ka darwaza kholta hai, isliye yaad rakho. (Asli kaam me tum puchhoge ki caller ko array abhi bhi chahiye ya nahi. Interview me tum ye zor se bolte ho.)

### Output ke sawaal

**Kya jawab hamesha hota hai?** Haan. Positive numbers anginat hain aur labels sirf `n`, to kam se kam 1 positive number khaali hai.

**Jawab kitna bada ho sakta hai?** Ye key sawaal hai, to dheere se karte hain. `n` labels zyada se zyada `n` alag positive numbers use kar sakte hain. Ab `n + 1` numbers `1, 2, ..., n + 1` ko dekho. Labels in sab ko cover nahi kar sakte. To inme se kam se kam 1 khaali hai. Isliye **jawab hamesha 1 aur n + 1 ke beech hota hai**.

**Jawab theek n + 1 kab hota hai?** Sirf tab jab labels theek `1, 2, ..., n` hon, kisi bhi order me. Har shelf par 1 se `n` tak ka alag number hai, na kachra, na repeat.

**Jawab theek 1 kab hota hai?** Jab bhi koi label 1 ke barabar na ho. Sirf 0 aur negatives wali pile 1 deti hai. Bade numbers ki pile bhi 1 deti hai.

**Agar bahut se numbers khaali hon to?** Hum sirf sabse chhota print karte hain. Sahi jawab sirf 1 hai, to hame ties ya "koi bhi do" wale niyam ki fikr nahi karni.

**Kya jawab overflow ho sakta hai?** Jawab zyada se zyada `n + 1 = 100001` hai. Wo hamesha `int` me aata hai.

> **Note:** "Jawab 1..n + 1 me hai" zor se bolna interview me pehla bada kadam hai. Isse tum har us label ko ignore kar sakte ho jo 1 se neeche ya `n` se upar hai. Aisa label kabhi jawab nahi ho sakta, aur `1..n` ke kisi number ko rok bhi nahi sakta. Ek bada input ek chhota sawaal ban jaata hai: 1 se `n` tak har `k` ke liye, kya `k` use hua hai ya nahi?

Chalo Sample 1 ko table me dekhte hain. Hum mark karte hain ki 1 se `n + 1 = 8` tak ke kaun se numbers use hue hain:

| number | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| use hua? | haan | haan | haan (do baar) | nahi | haan | nahi | haan | nahi |

Label -4 ka koi column hi nahi hai. Pehla "nahi" 4 hai, to jawab 4 hai. Dhyan do ki 6 aur 8 bhi khaali hain, par hame sirf sabse chhota chahiye.

Shuru karne ke liye itna kaafi hai. Hame input, output, jawab ki range, aur array ko reorder karne ki azaadi pata hai. Agar baad me pata chale ki koi sawaal chhoot gaya tha, to ruko aur apni tasveer theek karo. Code par patch mat lagao.

## Hal tak pahuncho

Tareeka chunne se pehle kuch examples haath se karte hain. Hame alag-alag kism ke examples chahiye: ek aasaan, ek kachre wala, ek jawab ki range ke kinare par, aur ek jo bholabhala lagta hai par hai nahi.

### Examples

**Example 1:** Sample 1, `5 3 7 1 3 -4 2` → `4`.

**Kyun ye example?** Ye sample hai, to sabke paas hai. Isme zyadatar niyam ek saath hain: ek repeat (3), ek negative label (-4), `n` ke barabar ek label (7, sabse bada number jisse hame matlab hai), aur `1..n` ke beech me baitha jawab.

**Example 2:** `2 3 1` → `4`.

**Kyun ye example?** Labels theek 1 se `n` hain, mix kiye hue. `1..n` me koi number khaali nahi, to jawab `n + 1` hai. Jo solution sirf `1..n` ke andar dekhta hai aur ye case bhool jaata hai, wo galat number print karta hai.

**Example 3:** `0 -5 1000000000 -1000000000` → `1`.

**Kyun ye example?** Kuch bhi kaam ka nahi hai. Har label 0 hai, negative hai, ya `n` se bahut aage hai. Jawab 1 hai, sabse chhota mumkin. Ye ye bhi dikhata hai ki 0 ko positive label kyun nahi ginna chahiye.

**Example 4:** `1 1 1 1 1` → `2`.

**Kyun ye example?** Har shelf par wahi label hai. Ye bholabhala lagta hai, par yahi wo test hai jo laaparwah swap loop ko tod deta hai, jaise hum aage dekhenge. Isme alag labels ki sabse kam ginti hai jisme phir bhi ek positive label hai.

**Example 5:** `3 4 -1 1 1 2` → `5`.

**Kyun ye example?** Ye sab kuch mila deta hai: ek negative label, 1 ka repeat, aur labels ki ek chain jinhe ek se zyada baar hilana padta hai. Labels 1, 2, 3, 4 sab hain, to jawab 5 hai, par 5 `n + 1` nahi hai (yahan `n = 6`, to `n + 1 = 7`). Kachra aur repeat ye baat chhupa lete hain ki array saaf permutation nahi hai.

**Example 6:** `4 3 2 7 8` → `1`.

**Kyun ye example?** 5 me se 3 labels (2, 3, 4) saath-saath hain, aur 7, 8 `n` se bade hain, to array lagbhag bhara dikhta hai. Par 1 gayab hai, to jawab 1 hai. Ye sikhata hai ki sabse chhota khaali number un bahut se labels ke peeche chhup sakta hai jo theek dikhte hain.

Chalo inhi sab par asli program se wahi checks chalate hain, taaki har jawab pakka ho:

| labels | jawab |
|---|---|
| `5 3 7 1 3 -4 2` | 4 |
| `2 3 1` | 4 |
| `0 -5 1000000000 -1000000000` | 1 |
| `1 1 1 1 1` | 2 |
| `3 4 -1 1 1 2` | 5 |
| `4 3 2 7 8` | 1 |
| `8 7 6 5 4 3 2 1` | 9 |

Aakhri row `1..8` ka ulta hai. Ye us seedhe tareeke ke liye sabse dheema input hai jisse hum aage milenge.

**Kaun sa example hum chunte hain?** Example 1. Isme repeat hai, negative number hai, `n` ke barabar label hai, aur jawab beech me hai. Ye idea chhupane ke liye bahut chhota nahi hai, aur dimag me rakhne ke liye bahut bada nahi: 7 numbers, aur jawab 4 aankh se check karna aasaan hai. Jab hame zyada movement wala doosra example chahiye hoga, hum Example 5 use karenge.

### Index 0 se shuru karo aur dheema tareeka lo

Chalo Example 1 ko imaandaar tareeke se karte hain, jaise Neha karti, 1 se shuru karke. Labels index 0 se 6 par hain: `5 3 7 1 3 -4 2`.

- Kya 1 label hai? `a[0] = 5`, `a[1] = 3`, `a[2] = 7`, `a[3] = 1` se compare karo. Index 3 par mil gaya. Ye **4** comparisons the.
- Kya 2 label hai? 5, 3, 7, 1, 3, -4, 2 se compare karo. Index 6 par mila, bilkul ant me. Ye **7** comparisons the.
- Kya 3 label hai? 5 se compare karo, phir 3 se. Index 1 par mil gaya. Ye **2** comparisons the.
- Kya 4 label hai? Saare 7 labels se compare karo. Nahi mila. Ye **7** comparisons the. Jawab 4 hai.

Kul 4 + 7 + 2 + 7 = **20 comparisons** 7 labels ke liye. Dheemi method ko shabdon me kehna ho to: "1 se shuru karke har number `k` ke liye har label dekho; pehle us `k` par ruko jise koi label nahi rakhta".

Chalo likh lete hain ki hamne kya dekha.

- **Sirf 1 se n tak ke labels matter karte hain.** 0, -4 ya 10^9 jaisa label kabhi jawab nahi ho sakta, aur `1..n` ka koi number nahi bhar sakta.
- **Repeat kuch nahi jodta.** Doosra 3 is baat ko nahi badalta ki kaun se numbers use hue hain.
- **Jawab 1..n + 1 me hai,** to `1..n` me har `k` ke liye hame sirf 1 bit chahiye: `k` use hua hai ya nahi?
- **Har method ko har label padhna padta hai.** Agar hum 1 label chhod dein, to wahi wo 1 ho sakta hai jo hame chahiye. To samay kam se kam O(n) hai.
- **n bits n slots me aa jaate hain.** Aur hamare paas pehle se `n` slots hain: array khud.

Chalo jawab ko ek equation ki tarah bhi likhte hain. Agar `S` labels ka set hai, to:

```
answer = the smallest k >= 1 with k not in S
```

aur range wale fact se, `answer ≤ n + 1`. Ye ek vaakya poori problem hai. Baaki editorial us `k` ko tez aur kam memory me dhoondhne ke baare me hai.

### Hame kitna samay chahiye?

Chalo constraint se target ka andaza lagate hain. `n` `10^5` tak hai. Costs aise dikhte hain:

| samay | n = 10^5 ke liye steps | nateeja |
|---|---|---|
| O(n^2) | lagbhag 5 · 10^9 | 1 second ke liye bahut dheema |
| O(n log n) | lagbhag 1.7 · 10^6 | theek |
| O(n) | 10^5 | theek, aur sabse achha mumkin |

Aur har box kya sujhata hai:

- **O(n log n)** hame sorting yaad dilata hai (ya heap, agar hame sirf minimum chahiye hota).
- **O(n)** hame set, map ya table ke saath ek pass yaad dilata hai: har step O(1) me.
- **O(log n)** hame binary search yaad dilata hai. Uske liye sorted data chahiye, aur wo hamare paas muft me nahi hai.
- **O(n^2)** loop ke andar loop hai. Ye hamara pehla, aasaan idea hai.

> **Note:** Abhi mat tay karo ki kaun sa box jeetega. Pehle sabko dekho. Interview me achhi aadat ye hai ki time limit jo tools allow karti hai unki list banao, phir dekho ki problem ki shape kaun sa maangti hai.

### Brute force

Haath wali method, code ke roop me: `k = 1, 2, 3, ...` try karo, aur har `k` ke liye saare labels scan karo.

```
k = 1
while k is somewhere in a[0..n-1]:
    k = k + 1
print k
```

Ye saaf taur par sahi hai. Ye numbers ko badhte order me check karta hai, aur pehle us par ruk jaata hai jo gayab hai. Ye O(1) extra space use karta hai.

Ye kitna dheema hai? Har try zyada se zyada `n` labels scan karta hai, aur zyada se zyada `n + 1` tries ho sakti hain. Jab labels `1..n` ulte order me hon, 1 dhoondhne me `n` steps lagte hain, 2 dhoondhne me `n - 1` steps, aur aise hi. Kul `n (n + 1) / 2 + n` comparisons. `n = 10^5` ke liye ye theek **5,000,150,000** hai. Hamne ye brute force C++ me `n = 100000` wale reverse test par chalaya. Hamari machine par ise lagbhag 1.5 seconds lage, aur limit 1 second hai. To ye time limit me fail hota hai. Chhote tests ke liye checker ke roop me ye theek hai.

Complexity: **O(n^2) time, O(1) space.**

Waste kahan hai? Har try wahi labels dobara chalta hai. Hum seekhte hain "1 index 3 par hai", phir use phenk dete hain aur 2 dhoondhne ke liye dobara chalte hain. Hame har label ko ek baar dekhna chahiye aur jo seekha wo likh lena chahiye.

### Kuch lubhaavne par galat ideas

Achhe solution se pehle, chalo wo ideas try karte hain jo zyadatar log sabse pehle sochte hain. Har ek fail hota hai, aur har fail kuch sikhata hai. Har idea ke liye hum Sample 1 par output dikhate hain (sahi jawab 4 hai).

**Idea A: jawab sabse bade label se ek zyada hai.**

"Labels 5 3 7 1 3 -4 2 hain. Sabse bada 7 hai, to 8 print karo." Ye idea sasta hai: ek pass, O(n) time, O(1) space.

**Par ye galat jawab deta hai!** Sample 1 par ye **8** print karta hai, aur jawab 4 hai. Ye idea maximum ke neeche ke holes bhool jaata hai. Numbers 4 aur 6 khaali hain, aur wo 8 se chhote hain.

**Sabak:** jawab *pehla* hole hai, ant ke baad wala number nahi. Maximum holes nahi dekh sakta.

**Idea B: "1 se n me 1 gayab" wali problem ka sum formula use karo.**

Jab labels `1..n` hon aur theek 1 number gayab ho, to gayab number `n(n+1)/2` minus labels ka sum hota hai. Yahan try karte hain: `n(n+1)/2 = 28`, aur `1..n` ke labels ka sum 5 + 3 + 7 + 1 + 3 + 2 = 21 hai. To hum 28 - 21 = 7 print karte hain.

**Par ye galat jawab deta hai!** Ye **7** print karta hai, aur jawab 4 hai. Formula tabhi chalta hai jab har number zyada se zyada ek baar aaye, aur theek 1 number gayab ho. Yahan 2 numbers gayab hain (4 aur 6) aur 1 number repeat hai (3), to sum in 2 galtiyon ke mel se bigad jaata hai, aur nateeje ka koi matlab nahi.

**Sabak:** sum sirf ginta hai. Wo ye nahi bata sakta ki *kaun se* numbers maujood hain. Agar koi trick "theek 1 gayab, koi repeat nahi" maangti hai, to statement dobara padho aur dekho ki kya hamare paas wo vaada hai. Yahan nahi hai.

**Idea C: positive labels ginno.**

"6 positive labels hain, to numbers 1 se 6 shayad le liye gaye hain, aur jawab 7 hai." Sample 1 par ye **7** print karta hai. Sahi jawab 4 hai.

**Par ye galat jawab deta hai!** 6 positive labels 5, 3, 7, 1, 3, 2 hain. Inme se ek (3) repeat hai. Ek aur (7) 6 se aage hai. Kitne labels hain ye ginne se pata nahi chalta ki wo kaun se numbers hain.

**Sabak:** ginti "kitne" ka jawab deti hai, par hame "kaun sa" puchha gaya hai.

**Idea D: labels sort karo aur har ek ko uski position se compare karo.**

Sort karna achhi aadat hai. Chalo Sample 1 sort karte hain: `-4 1 2 3 3 5 7`. Ab index `i` ki value ko `i + 1` se compare karo. Index 0 par -4 hai, jo 1 nahi hai. To hum 1 print karte hain.

**Par ye galat jawab deta hai!** Ye **1** print karta hai, aur jawab 4 hai. Kachra label -4 aur repeat 3 har position ko khisaka dete hain, isliye "value barabar index plus 1" ka matlab ab "ye number maujood hai" nahi raha.

Ye idea bekaar nahi hai. Ise sirf 1 repair chahiye: sorted labels par chalo, ek counter `k` rakho jo 1 se shuru ho, aur jab bhi koi label `k` ke barabar ho, `k` me 1 jodo. `k` se chhote labels (kachra, repeats) skip ho jaate hain, aur pehla hole counter ko rok deta hai. Chalo `-4 1 2 3 3 5 7` par check karte hain: `k` 1 se shuru hota hai; -4 1 nahi hai; label 1 se `k = 2`; label 2 se `k = 3`; label 3 se `k = 4`; doosra 3 4 nahi hai; label 5 4 nahi hai; label 7 4 nahi hai. Hum **4** print karte hain. Sahi.

Ye ek asli solution hai, **O(n log n) time** me. Ise likhna aasaan hai aur interview me ye achha fallback hai. Par sorting problem ki zaroorat se zyada kharch karti hai, aur sort ko ya to copy chahiye ya O(log n) space apna. Chalo O(n) dhoondhte hain.

### Better

Labels par **ek baar** chalo aur jo dekho wo likh lo. Size `n + 2` ka ek extra array `seen` banao, sab false. Har label `v` ke liye: agar `1 ≤ v ≤ n`, to `seen[v] = true` karo. Baaki har label ignore karo. Phir jawab 1 se shuru karke pehla `k` hai jiska `seen[k]` false hai.

Kyunki `seen[n + 1]` kabhi set nahi hota, scan hamesha `n + 1` tak ruk jaata hai. To `n + 1` wale case ke liye alag code nahi chahiye. Isiliye array ka size `n + 2` hai: indexes 0 se `n + 1`.

Chalo Example 1 par chalate hain. Labels 5, 3, 7, 1, 3 (phir se), 2 har ek ek flag set karte hain. Label -4 skip hota hai. Hum 6 flags set karte hain, par 3 do baar set hota hai, to 5 alag flags on hain: 1, 2, 3, 5, 7. Scan `seen[1]`, `seen[2]`, `seen[3]` true dekhta hai aur `seen[4]` false. Jawab **4** hai.

Complexity: **O(n) time, O(n) extra space.** Mark karne ke liye ek pass, scan karne ke liye ek pass. Hash set wahi kaam karta hai, bas bade constant ke saath.

Ye solution yahan har test pass karta hai. Tests ye nahi naap sakte ki tum kitni extra memory use karte ho, to agar sirf accepted jawab chahiye, to ye kaafi hai. Interview me agla sawaal turant aata hai: "Kya tum ise **extra array ke bina** kar sakte ho?"

Ye is problem ka aur is chapter ka asli sabak hai. Socho hamare paas kya hai: extra array `seen` me har number `1..n` ke liye 1 slot hai. Input array me bhi `n` slots hain. Kya input array `seen` ka kaam kar sakta hai?

### Optimal

Maano **index `v - 1` number `v` ka ghar hai**. Index 0 1 ka ghar hai. Index 1 2 ka ghar hai. Index `n - 1` `n` ka ghar hai.

Agar hum har label `v` ko `1..n` me uske ghar tak pahuncha sakein, to array padhna aasaan hai:

- index `i` jo `i + 1` rakhta hai, uska matlab hai "number `i + 1` use hua hai";
- index `i` jo kuch aur rakhta hai, uska matlab hai "`i + 1` ko kisi ne ghar nahi pahunchaya", to `i + 1` khaali hai.

Pehla index `i` jahan `a[i] != i + 1` ho, jawab `i + 1` deta hai. Agar har index apna number rakhta hai, to labels theek `1..n` the aur jawab `n + 1` hai.

Ye **index as a hash** wala idea hai: value khud batati hai ki wo kahan ki hai, to array apne hi "seen" marks rakhta hai. Hash function ki zaroorat nahi, kyunki address bas `v - 1` hai.

**Labels ko ghar kaise pahunchaye?** Swaps se. Ye wahi cyclic sort hai jo tum is chapter me mil chuke ho. Index `i` par khade ho. Agar `a[i] = v` `1..n` me hai, aur uska ghar `v - 1` pehle se `v` nahi rakhta, to `a[i]` ko `a[v - 1]` se swap karo. Ab `v` hamesha ke liye ghar me hai. Index `i` par kuch naya aa gaya, to use phir dekho: shayad wo bhi ghar jaana chahta hai. Tab tak swap karte raho jab tak index `i` ki value range ke bahar na ho, ya pehle se ghar me na ho, ya aisa repeat na ho jiska ghar pehle se bhara hai. Phir `i + 1` par jao.

```
for i = 0 .. n-1:
    while 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
        v = a[i]
        j = v - 1          # target index first
        swap a[i] and a[j]
ans = n + 1
for i = 0 .. n-1:
    if a[i] != i + 1:
        ans = i + 1
        break
print ans
```

**Stop rule hi poori trick hai.** `while` condition ko dhyan se dekho. Wo ye nahi kehti "jab tak `a[i]` ghar me nahi hai", yaani `a[i] != i + 1`. Wo kehti hai "jab tak `a[i]` ke ghar me wahi value pehle se na ho". Fark sirf repeats me padta hai, aur repeats hi wo jagah hain jahan loops galat jaate hain.

Is code me 3 swabhavik galtiyan hain. Har ek pehle theek lagti hai. Chalo har ek jaan-boojh kar karte hain aur asli output dekhte hain.

#### Galat mod 1: sirf tab ruko jab a[i] ghar me ho

Pehla version jo bahut log likhte hain:

```
while 1 <= a[i] <= n and a[i] != i + 1:
    swap a[i] and a[a[i] - 1]
```

"Tab tak swap karo jab tak index `i` apna number na rakh le." Sahi lagta hai. Isse Example 4, `1 1 1 1 1` par try karo. Index 0 par 1 hai: ghar me, theek. Index 1 par 1 hai, jo 2 nahi hai, to index 0 se swap karo. Index 0 par bhi 1 hai. Swap 1 ko 1 se badalta hai, kuch nahi badalta, index 1 par abhi bhi 1 hai, aur loop phir swap karta hai. Aur phir. Hamesha.

**Par ye galat jawab deta hai!** Program kabhi kuch print nahi karta. Hamne ise isi input par aur Sample 1 par chalaya, aur dono run 100000 swaps ke baad bina khatam hue roke gaye. Sample 1 par doosra 3 index 0 par pahunchne ke baad loop atak jaata hai: index 0 par 3 hai, uska ghar (index 2) par bhi 3 hai, aur `a[0] != 1`, to loop 3 ko 3 se hamesha swap karta rehta hai.

**Sabak:** jab koi value ghar nahi ja sakti kyunki uska ghar pehle se barabar value se bhara hai, to use wahin rehna chahiye. Stop rule ko ghar se compare karna hai, `a[a[i] - 1] != a[i]`, current index se nahi.

#### Galat mod 2: swap ka order

C++ ya Java me haath se likha swap aksar aisa hota hai:

```
int t = a[i];
a[i] = a[a[i] - 1];
a[a[i] - 1] = t;   // a[i] has already changed here!
```

Teesri line `a[i]` ko dusri line ke overwrite karne ke **baad** padhti hai. To wo `t` ko galat slot me likhti hai. Chalo ise Example 2, `2 3 1` par chalate hain. Index 0 par `t = 2`. Dusri line `a[1] = 3` ko `a[0]` me copy karti hai. Ab `a[0] = 3`, to teesri line `t = 2` ko `a[2]` me likhti hai. Array `3 3 2` ban jaata hai. **Label 1 gayab ho gaya**: wo `a[2]` par tha, aur hamne use overwrite kar diya. Labels badal gaye, to ab har jawab galat data par tika hai.

**Par ye galat jawab deta hai!** Loop phir `3 3 2` aur `2 3 2` ke beech hamesha ghoomta rehta hai. Sample 1 par bhi ye kabhi khatam nahi hota.

Wahi jaal Python ke `a[i], a[a[i] - 1] = a[a[i] - 1], a[i]` me bhi chhupa hai. Python pehle right side banata hai, phir targets ko left se right assign karta hai. `a[i]` assign hone ke baad agla target `a[a[i] - 1]` naye `a[i]` ko use karta hai. Hamne ise Example 2 par chalaya aur wahi `3 3 2` mila.

**Sabak:** pehle target index `j = a[i] - 1` ko apne alag variable me nikalo, phir `a[i]` aur `a[j]` ko swap karo. Isiliye hamare code me `j = v - 1` alag line me hai.

#### Galat mod 3: while ki jagah if

Teesra version `while` ko `if` se badalta hai:

```
for i = 0 .. n-1:
    if 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
        swap a[i] and a[a[i] - 1]
```

"Har index 1 swap karta hai, to kul kaam saaf hai." Par swap ke baad index `i` par koi doosra number baitha hai, aur wo bhi ghar jaana chahta ho sakta hai. `if` ke saath hum aage badh jaate hain aur use phir nahi dekhte.

Chalo `2 3 4 1` try karte hain (labels theek `1..4` hain, to jawab 5 hona chahiye). Index 0 par 2 hai, to use ghar bhejo: `3 2 4 1`. Ab index 0 par 3 hai, par hum aage badhte hain. Index 1 par 2 hai: ghar me. Index 2 par 4 hai, to use ghar bhejo: `3 2 1 4`. Ab index 2 par 1 hai, par hum aage badhte hain. Index 3 par 4 hai: ghar me. Aakhri scan `a[0] = 3` dekhta hai, jo 1 nahi hai.

**Par ye galat jawab deta hai!** Ye **1** print karta hai, aur jawab 5 hai.

**Sabak:** index `i` par aaya naya value ek taaza problem hai. Loop tab tak chalna chahiye jab tak index `i` settle na ho jaye. `while` use karo.

Ab sahi code ko kai examples par chalate hain. Har swap ke baad hum `a` likhte hain.

### Swaps ke saath examples hal karte hain

#### Example 1: `5 3 7 1 3 -4 2`, n = 7

**i = 0.** `a[0] = 5`, aur 5 ka ghar index 4 hai, jisme 3 hai, 5 nahi. Swap: `3 3 7 1 5 -4 2`. Ab `a[0] = 3`, aur 3 ka ghar index 2 hai, jisme 7 hai. Swap: `7 3 3 1 5 -4 2`. Ab `a[0] = 7`, aur index 6 par 2 hai. Swap: `2 3 3 1 5 -4 7`. Ab `a[0] = 2`, aur index 1 par 3 hai. Swap: `3 2 3 1 5 -4 7`. Ab `a[0] = 3`, aur uska ghar, index 2, **pehle se 3 rakhta hai**. Ye 3 repeat hai. Ruko, aur use abhi ke liye index 0 par chhod do.

**i = 1.** `a[1] = 2`, pehle se ghar me. **i = 2.** `a[2] = 3`, pehle se ghar me.

**i = 3.** `a[3] = 1`, aur 1 ka ghar index 0 hai, jisme 3 hai. Swap: `1 2 3 3 5 -4 7`. Ab `a[3] = 3`, aur index 2 pehle se 3 rakhta hai. Ruko. Repeat 3 index 3 par aa gaya. Ye theek hai: index 3 number 4 ka hai, aur kisi ne 4 nahi laya.

**i = 4.** 5 ghar me hai. **i = 5.** -4 range ke bahar hai: skip. **i = 6.** 7 ghar me hai.

Scan: index 0 par 1, index 1 par 2, index 2 par 3, aur index 3 par 3 hai, jo 4 nahi hai. **Jawab 4 hai.** Ye haath wale jawab se milta hai. Kul 5 swaps hue, aur har swap ne 1 number ko hamesha ke liye ghar pahunchaya. Array `1 2 3 3 5 -4 7` par khatam hota hai.

#### Example 5: `3 4 -1 1 1 2`, n = 6

**i = 0.** `a[0] = 3`, ghar index 2 par -1 hai. Swap: `-1 4 3 1 1 2`. Ab `a[0] = -1`, range ke bahar. Ruko.

**i = 1.** `a[1] = 4`, ghar index 3 par 1 hai. Swap: `-1 1 3 4 1 2`. Ab `a[1] = 1`, ghar index 0 par -1 hai. Swap: `1 -1 3 4 1 2`. Ab `a[1] = -1`, range ke bahar. Ruko.

**i = 2.** 3 ghar me hai. **i = 3.** 4 ghar me hai. **i = 4.** `a[4] = 1`, aur uska ghar, index 0, pehle se 1 rakhta hai. Repeat. Ruko.

**i = 5.** `a[5] = 2`, ghar index 1 par -1 hai. Swap: `1 2 3 4 1 -1`. Ab `a[5] = -1`, range ke bahar. Ruko.

Scan: indexes 0, 1, 2, 3 par 1, 2, 3, 4 hain. Index 4 par 1 hai, jo 5 nahi hai. **Jawab 5 hai.** Kul 4 swaps hue. Dheemi method ko is input ke liye 19 comparisons chahiye the. Dekho kaise kachra (-1) aur repeat (1) indexes 4 aur 5 par pahunch gaye, un numbers ke ghar jo kisi ne nahi laye.

#### Example 6: `4 3 2 7 8`, n = 5

**i = 0.** `a[0] = 4`, ghar index 3 par 7 hai. Swap: `7 3 2 4 8`. Ab `a[0] = 7`, jo `n = 5` se zyada hai. Range ke bahar. Ruko.

**i = 1.** `a[1] = 3`, ghar index 2 par 2 hai. Swap: `7 2 3 4 8`. Ab `a[1] = 2`, ghar me. Ruko.

**i = 2, 3.** 3 aur 4 ghar me hain. **i = 4.** `a[4] = 8`, range ke bahar.

Scan: index 0 par 7 hai, 1 nahi. **Jawab 1 hai.** Kul 2 swaps hue. Labels 2, 3, 4 ghar gaye, par ghar index 0 par koi mehmaan nahi aaya.

#### Example 4: `1 1 1 1 1`, n = 5

**i = 0.** 1 ghar me hai. **i = 1.** `a[1] = 1`. Uska ghar, index 0, pehle se 1 rakhta hai. `while` test turant false hai. Koi swap nahi. `i = 2, 3, 4` ke liye bhi wahi. 0 swaps. Scan: index 0 par 1 hai, theek. Index 1 par 1 hai, jo 2 nahi hai. **Jawab 2 hai.**

#### Examples 2, 3 aur reverse

Example 2, `2 3 1`: index 0 2 ko ghar bhejta hai (`3 2 1`), phir 3 ko ghar (`1 2 3`), aur phir 1 ghar me hai. Ye 2 swaps hain. Scan dekhta hai ki har index apna number rakhta hai, to jawab `n + 1 = 4` rehta hai.

Example 3, `0 -5 1000000000 -1000000000`: har value range ke bahar hai. Koi swap nahi hota. Index 0 par 1 nahi hai, to jawab 1 hai.

Reverse `8 7 6 5 4 3 2 1`: index 0 8 ko ghar bhejta hai aur 1 wapas paata hai, to `1 7 6 5 4 3 2 8`. Index 1 7 ko ghar bhejta hai aur 2 paata hai. Index 2 6 ko ghar bhejta hai aur 3 paata hai. Index 3 5 ko ghar bhejta hai aur 4 paata hai. Ye 4 swaps hain, aur phir poora array `1 2 3 4 5 6 7 8` hai. Jawab 9 hai. Dheemi method ko yahan 44 comparisons chahiye the, aur swap method ko 4 swaps aur 8 scan steps.

### Ye khatam kyun hota hai, aur O(n) kyun hai

Code loop ke andar loop hai, jiska aksar matlab O(n^2) hota hai. Chalo iski jagah swaps ginte hain. Har swap ek value `v` ko uske ghar `v - 1` me daalta hai, jahan wo pehle nahi thi, kyunki `while` condition kehti hai `a[v - 1] != v`. Jab ek ghar apni value rakh leta hai, to koi baad ka swap us value ko bahar nahi nikalta. To `n` gharon me se har ek zyada se zyada ek baar bharta hai, aur **poore run me zyada se zyada `n` swaps hote hain.**

Har `while` test ya to swap karta hai ya `while` ko khatam karta hai. To kul tests zyada se zyada `n` swaps plus `n` stops hain. Aakhri scan zyada se zyada `n` steps hai. Kul samay O(n) hai.

Example 1 ke liye 5 swaps `n = 7` se bahut kam hain. Reverse example me 4 swaps `n = 8` se kam hain. Aam taur par swaps ki ginti zyada se zyada `n` hai.

Extra space: kuch integer variables. Swaps input array ko reorder karte hain, par koi naya array nahi banta. Wahi O(1) extra space hai jo interviewer ne maangi thi. Keemat ye hai ki input ka order bigad jaata hai. Agar caller ko original order abhi bhi chahiye, to ya to pehle array ki copy lo (aur phir tum O(n) space par wapas aa gaye) ya ye trade-off zor se bolo.

Saare complexity boxes ek saath:

| solution | samay | extra space |
|---|---|---|
| Brute force (1, 2, 3, ... try karo) | O(n^2) | O(1) |
| Sort karo, phir counter ke saath chalo | O(n log n) | O(1) ya O(n), sort ke hisaab se |
| Better (`seen` array) | O(n) | O(n) |
| Optimal (ghar tak swap) | O(n) | O(1) |


### Proof ka khaka: jawab sahi kyun hai

Tez program jo galat ho, uski koi keemat nahi. To chalo chhote steps me sabit karte hain ki optimal solution sahi hai. Phase 1 (swaps) ke baare me 3 facts hain, phir nateeja.

**Fact 1: swaps sirf reorder karte hain.** Har swap 2 elements badalta hai. Koi label banta, khota ya badalta nahi. To phase 1 ke baad array me bilkul wahi labels hain jo pehle the, naye order me. (Ye wahi fact hai jo Galat mod 2 todta hai: uska 'swap' ek label kho deta hai.)

**Fact 2: jo ghar apna number rakhta hai wo kabhi nahi badalta.** Index `j` ko *filled* kaho jab `a[j] = j + 1`. Swap index `i` aur index `j = v - 1` ko chhuta hai. `while` condition se `a[j] != v`, to swap se pehle `j` filled nahi hai. Kya swap se pehle `i` filled ho sakta hai? Agar hota, to `a[i] = i + 1 = v`, to `j = i` aur `a[j] = v`, aur condition false hoti. To koi swap nahi hota. Isliye swap se pehle dono chhue gaye indexes unfilled hain. Swap ke baad `j` filled hai. To swap kabhi kuch unfilled nahi karta, aur kam se kam 1 naya index fill karta hai. Ye "Ye khatam kyun hota hai" wala ginti ka argument hai.

**Fact 3: jab index `i` par `while` khatam hota hai, `i` ki value atki hui hai.** "Atki hui" ka matlab hai ki wo range ke bahar hai, ya uske ghar me pehle se wahi number hai. Ye bilkul `while` condition ka ulta hai.

Ab nateeja. Hum dikhate hain ki `1..n` me har `k` ke liye: **phase 1 ke baad, `a[k - 1] = k` tabhi hota hai jab `k` ek label ho.**

*Agar `a[k - 1] = k`, to `k` ek label hai.* Ye Fact 1 se nikalta hai: array me sirf original labels hain, aur `k` usme hai.

*Agar `k` ek label hai, to `a[k - 1] = k`.* Maan lo nahi. Fact 1 se, `k` abhi bhi array me kisi index `p` par hai, aur `p != k - 1`. Us pal ko dekho jab index `p` ka `while` khatam hua. Us samay `p` ki value atki hui thi (Fact 3). Uske baad, index `p` sirf 1 tarah badal sakta hai: koi baad ka swap `p` ko apna ghar bana kar use kare, jo wahan `p + 1` likhta hai aur `p` ko hamesha ke liye filled kar deta hai (Fact 2). Par ant me `a[p] = k`, aur `k != p + 1` kyunki `p != k - 1`. To index `p` apne `while` ke baad nahi badla. To ant me `a[p] = k` atka hua hai: `k` range me hai, to uska ghar `k - 1` `k` rakhta hai. Matlab `a[k - 1] = k`, jo hame chahiye tha. Ye hamari assumption se takrata hai. To claim sahi hai.

**Nateeja.** Sabse chhota khaali positive number sabse chhota `k` hai jo label nahi hai. Agar `k` `1..n` me hai, to wo khaali tabhi hai jab `a[k - 1] != k`. To pehla index `i` jahan `a[i] != i + 1` ho, jawab `i + 1` deta hai. Agar aisa koi index nahi, to `1..n` ka har `k` ek label hai, aur shuru wala pigeonhole fact kehta hai ki jawab `n + 1` hai. Scan bilkul yahi karta hai.

> **Note:** Interview me proof itna lamba hona zaroori nahi. 3 facts ek-ek vaakya me bolo: swaps sirf reorder karte hain, filled ghar filled rehta hai, atki hui value wahin rehti hai. Agar tum ye keh sakte ho, to interviewer jaan jaata hai ki tum samajhte ho ki loop safe kyun hai.

### Recap

Chalo safar ko 3 insights me rakhte hain.

1. **Jawab 1..n + 1 me hai.** Isse sirf `1..n` ke labels matter karte hain.
2. **Array me utne hi slots hain jitne numbers track karne hain.** To value `v` index `v - 1` par reh sakti hai.
3. **Aise stop rule ke saath swap karo jo ghar dekhta hai.** Range ke bahar ke labels aur repeats ghar nahi ja sakte, to wo wahin rehte hain. Har swap ek ghar hamesha ke liye bharta hai, to kaam O(n) hai.

### Pseudocode

Chalo final plan seedhe steps me likhte hain. Agle section me use code bana denge.

```
read n and the array a
phase 1: make every label v in 1..n sit at index v - 1 if it can
    for i from 0 to n - 1:
        while a[i] is in 1..n and a[a[i] - 1] is not a[i]:
            v = a[i]
            j = v - 1
            swap a[i] and a[j]
phase 2: find the first index that does not hold its own number
    answer = n + 1
    for i from 0 to n - 1:
        if a[i] is not i + 1:
            answer = i + 1
            stop
print answer
```

## Code likho

Agar examples aur pseudocode saaf hain, to ye hissa chhota aur aasaan hai. Zyadatar kaam sochne me tha. Type karne se pehle ye sanity checks hain:

- Kya `a[a[i] - 1]` ke kisi bhi use se pehle range check `1 ≤ a[i] ≤ n` hai?
- Kya `while` tab rukta hai jab ghar pehle se wahi value rakhta ho (`a[a[i] - 1] != a[i]`), aur tab nahi jab `a[i] == i + 1`?
- Kya target index swap ke kuch likhne se pehle apne variable me save hai?
- Kya jawab `n + 1` se shuru hota hai, taaki "1..n sab use hue" wala case `n + 1` print kare?
- Kya 0 kachra ginta hai? Wo range `1..n` ke bahar hai, to range check use khud skip kar deta hai.
- Kya `while` use hua hai, `if` nahi, taaki index `i` par aane wali value bhi check ho?
- Kya input tezi se padha ja raha hai? 10^5 numbers chhote hain, par aadat muft hai.
- Kya dono loops me `i` `n - 1` tak chalta hai (`i < n`, `i <= n` nahi)?
- Kya program ek number aur ek newline print karta hai?

**Brute force se test karo.** Ek chhota loop likho jo random arrays banaye jinme `n` 8 tak ho aur values -3 se 10 tak, swap solution aur "1, 2, 3 try karo" brute force dono chalaye, aur pehle farak par ruk jaye. Chhoti values se repeats bahut aam ho jaate hain, to kharab stop rule kuch hi tries me hang ho jaata hai (run par time limit lagao). Gayab `n + 1` tab dikhta hai jab koi random array permutation nikal aaye. Random values shayad hi aisi milti hain, to jaan-boojh kar `1..n` ke permutations bhi banao.

Ye raha poora C++ program.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Phase 1: send every label v in 1..n to its home index v - 1 by swaps.
    // A label that is out of range, or whose home already holds v, stays where it is.
    for (int i = 0; i < n; i++) {
        while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
            int v = a[i];
            int j = v - 1;               // compute the target index first
            a[i] = a[j]; a[j] = v;       // viz: swap
        }
    }
    // Phase 2: the first index whose label is not its home number gives the answer.
    int ans = n + 1;
    for (int i = 0; i < n; i++) {
        if (a[i] != i + 1) {
            ans = i + 1;   // viz: found
            break;
        }
    }
    cout << ans << '\n';
    return 0;
}
```

Aur wahi program Java me.

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // Phase 1: send every label v in 1..n to its home index v - 1 by swaps.
        // A label that is out of range, or whose home already holds v, stays where it is.
        for (int i = 0; i < n; i++) {
            while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
                int v = a[i];
                int j = v - 1;               // compute the target index first
                a[i] = a[j]; a[j] = v;       // viz: swap
            }
        }
        // Phase 2: the first index whose label is not its home number gives the answer.
        int ans = n + 1;
        for (int i = 0; i < n; i++) {
            if (a[i] != i + 1) {
                ans = i + 1;   // viz: found
                break;
            }
        }
        System.out.println(ans);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
```

> **Note:** Dekho solution kitna chhota hai, sochne ke muqable. Code me logic ki 8 lines hain. Is editorial ka baaki sab ye batane ke liye tha ki wo 8 lines sahi kyun hain. Is tarah ki problems me ye normal hai.

### C++ program, line by line

- **`#include <bits/stdc++.h>` aur `using namespace std;`** standard tools lete hain: `vector`, `cin`, `cout`. Contests ke liye ye aam shortcut hai.
- **`ios::sync_with_stdio(false); cin.tie(nullptr);`** `cin` aur purane C input ke beech ka dheema link band karte hain. `10^5` numbers ke saath pass hone ke liye ye zaroori nahi, par achhi aadat hai aur 1 line me ho jaata hai.
- **`int n; cin >> n;`** shelves ki ginti padhta hai.
- **`vector<int> a(n);`** `n` integers ka array banata hai. Label ka size zyada se zyada `10^9` hai, jo `int` me aata hai (limit lagbhag 2.1 · 10^9).
- **Padhne wala loop** labels ko `a[0]` se `a[n - 1]` me rakhta hai.
- **Bahar wala `for (int i = 0; i < n; i++)`** har index ko ek baar dekhta hai. Ye "index `i` par khade ho" wala step hai.
- **`while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i])`** dil hai. 1st hissa, `a[i] >= 1`, 0 aur negative labels ko bahar phenkta hai. 2nd hissa, `a[i] <= n`, bahut bade labels ko bahar phenkta hai. Dono true hone ke baad hi hum `a[a[i] - 1]` nikalte hain, to index hamesha valid rehta hai. 3rd hissa puchhta hai: kya ghar me pehle se ye value hai? Agar haan, to hum ruk jaate hain. Ye repeat wala niyam hai.
- **`int v = a[i];`** label ko save karta hai, kyunki `a[i]` badalne wala hai.
- **`int j = v - 1;`** `v` ka ghar hai. Hum use kuch likhne se pehle nikalte hain.
- **`a[i] = a[j]; a[j] = v;`** swap hai. Purana `a[j]` index `i` par jaata hai, aur `v` ghar jaata hai. Jo value index `i` par aayi use `while` phir se test karega.
- **`int ans = n + 1;`** wo jawab hai agar koi index galat na ho. Ye line Example 2 ko sambhalti hai.
- **Doosra `for` loop** har index dekhta hai. `if (a[i] != i + 1)` pehla index dhoondhta hai jo apna number nahi rakhta. Hum `ans = i + 1` set karte hain aur `break` karte hain, kyunki hame sabse chhota chahiye.
- **`cout << ans << '\n';`** jawab ek baar print karta hai.

### Java program, line by line

- **`public class Main`** judge ke liye zaroori hai: class ka naam `Main` hona chahiye.
- **`In in = new In();`** tez reader banata hai. Class `In` file ke neeche hai. Wo `BufferedReader` aur `StringTokenizer` use karti hai. Bade inputs ke liye ye `Scanner` se bahut tez hai. Tum sirf `in.nextInt()` bulate ho.
- **`int n = in.nextInt();`** shelves ki ginti padhta hai.
- **`int[] a = new int[n];`** array banata hai. Har label `int` me aata hai, jaise C++ me.
- **Padhne wala loop** `a` bharta hai.
- **`for` aur `while` lines** C++ jaisi hi hain. Java har array access check karta hai. Agar tumne range test galat order me likha, to `a[a[i] - 1]` chupchap kachra padhne ki jagah `ArrayIndexOutOfBoundsException` se crash karega. Bugs dhoondhne ke liye ye achha hai, aur sahi order kabhi crash nahi karta.
- **`int v = a[i]; int j = v - 1; a[i] = a[j]; a[j] = v;`** Java me array elements ke liye built-in swap nahi hai, to hum save kiye `v` ke saath haath se karte hain. Wahi niyam: pehle `j` nikalo.
- **`int ans = n + 1;` aur scan loop** C++ jaise hi hain.
- **`System.out.println(ans);`** jawab aur newline print karta hai.
- **`In` class** me `next()` hai, jo agla text ka tukda padhta hai, aur `nextInt()`, jo use `int` banata hai. `next()` tab tak lines padhta rehta hai jab tak token na mile. Isse farak nahi padta ki labels 1 line me hain ya kai lines me.

Neeche ke Python aur JavaScript versions wahi 2 phases follow karte hain. Python left side ko left se right assign karta hai, to tuple assignment se pehle use save kiya hua `j = v - 1` chahiye. JavaScript me labels `Int32Array` me rakhe gaye hain, kyunki har label 32 bits me aata hai, aur typed arrays swaps ko sasta banate hain.

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain, aur dekhte hain ki har swap ek number ko ghar bhejta hai aur phir scan pehle us index par ruk jaata hai jo galat number rakhta hai. Neeche ke slider me array dikhta hai, index `i`, save kiya hua value `v` aur target `j` ke saath.

[[visual:first-free-shelf-dry-run]]

Wahi run table me. Har row 1 swap hai. Hum swap ke baad ka array likhte hain.

| swap | i | v | j | swap ke baad array |
|---|---|---|---|---|
| 1 | 0 | 5 | 4 | 3 3 7 1 5 -4 2 |
| 2 | 0 | 3 | 2 | 7 3 3 1 5 -4 2 |
| 3 | 0 | 7 | 6 | 2 3 3 1 5 -4 7 |
| 4 | 0 | 2 | 1 | 3 2 3 1 5 -4 7 |
| 5 | 3 | 1 | 0 | 1 2 3 3 5 -4 7 |

Swap 4 ke baad, index 0 par ek 3 hai jiske ghar me pehle se 3 hai, to `while` ruk jaata hai. Indexes 1 aur 2 ghar me hain. Swap 5 ke baad, index 3 par repeat 3 hai. Index 5 par kachra -4 hai. Phir scan `a[3] = 3` dekhta hai, jo 4 nahi hai, to wo 4 print karta hai.

**Time complexity: O(n):** swaps ki ginti ke liye "Ye khatam kyun hota hai" dekho. Aakhri scan zyada se zyada `n` steps hai. `n = 10^5` ke liye ye kuch sau hazaar seedhe steps hain. Brute force ko 5 · 10^9 comparisons tak chahiye. Sabse bade reverse test par hamara swap version hamari machine par kuch milliseconds me chala.

**Space complexity: O(1) extra.** Kuch integers. Input array ko marks ki table ki tarah dobara use kiya gaya hai. `seen` array wala version O(n) extra leta hai aur utna hi tez hai.

### Dilchasp observations

- **Jawab ki range problem ko chhota kar deti hai.** "Jawab 1..n + 1 me hai" sabhi positive numbers par search ko `n` yes/no sawaalon me badal deta hai.
- **Value hi address hai.** Number `v` index `v - 1` par rehta hai. Ek baar ye dikh jaye, to input array apni hi hash table ban sakta hai, aur hash function ki zaroorat nahi.
- **Repeats aur kachra method ke liye ek jaise hain.** Jis repeat ka ghar bhara hai, aur -4 jaisa label, dono bas wahin rehte hain jahan hain. Dono aise slot me pahunchte hain jiska index kehta hai "ye number gayab hai".
- **Sorting fallback hai, goal nahi.** Sorting sahi O(n log n) jawab deti hai, aur ise jaanna achha hai. Par array-as-table idea wahi order muft me deta hai: swaps har number ko us index par rakhte hain jo uski value batati hai.
- **Trade ye hai: input ka order dekar space.** Hame O(1) space milti hai, aur labels ka original order kho jaata hai.

### Hamne ise kaise test kiya

- Brute force ne har chhota test check kiya.
- `1..n` ke permutations (shuffled aur reverse) `n + 1` wale jawab ko check karte hain, `n = 10^5` tak.
- Aise arrays jisme har label 1 ho, har label 2 ho, aur "1..k me se har ek do baar" ho, wo swap loop ko hamesha chalaye rakhte hain jisme repeat check nahi hai.
- Aise labels jo sab 0 ya negative hon, aur jo sab `n` se bade hon, jawab 1 dete hain.
- `0 1 2 3 4 5` check karta hai ki 0 kabhi kisi number ko nahi bharta. 0 ke bina bahut se tests 0 ko positive ginne wali galti pakadte hain.
- Bade tests jahan jawab `n` ke paas hai, ya `n + 1` hai, "1, 2, 3 try karo" scan ko lagbhag 5 · 10^9 comparisons karne par majboor karte hain aur wo time out ho jaata hai.
- Theek `-10^9` aur `10^9` par labels check karte hain ki bade values sahi padhe aur skip hote hain.

### Hal kiye hue variants

Jab tum idea jaan lete ho, to uske cousins hal kar sakte ho. Ye 4 hain, har ek ke saath hal kiya hua jawab.

#### Variant 1: 0 se shuru hone wala sabse chhota gayab number

**Task.** Ab labels 0 se shuru ho sakte hain, aur 0 ginta hai. Sabse chhota number `k ≥ 0` print karo jo label nahi hai.

**Kya badalta hai?** Jawab ab `0..n` me hai. Ise hal karne ke 2 tareeke hain.

**Tareeka 1: original me badal do.** Sabse chhota `k ≥ 0` jo label nahi hai, wo seedha 0 hai agar 0 label nahi hai. Agar 0 label hai, to 0 use ho chuka hai, aur jawab sabse chhota positive number hai jo label nahi, yaani bilkul original jawab. To: 0 dhoondho. 0 nahi mila? 0 print karo. Warna original solution chalao. Naya code nahi chahiye.

**Tareeka 2: gharon ko shift karo.** `n + 1` candidates hain aur sirf `n` labels. Number `v` ka ghar index `v` hai, `v - 1` nahi. Hum labels ko `0..n - 1` me rakhte hain (label `n` ka koi ghar nahi). Aakhri scan pehla index `i` dhoondhta hai jahan `a[i] != i`, aur default jawab `n` hai.

**Kaun sa chunein?** Dono O(n) samay aur O(1) extra space me chalte hain. Tareeka 1 me 0 ke liye 1 extra scan lagta hai aur wo pehle se test kiya hua code dobara use karta hai, to galti ki jagah kam hai. Tareeka 2 me naya code likhna padta hai, aur naye code ke apne jaal hain (ghar `v` hai, guard `a[i] < n` hai, default `n` hai). Interview me pehle Tareeka 1 bolo, kyunki wo dikhata hai ki tum reduction dekhte ho, phir Tareeka 2 dikhao agar interviewer maange.

```cpp
int smallestFromZero(vector<int> a) {
    int n = a.size();
    for (int i = 0; i < n; i++) {
        while (a[i] >= 0 && a[i] < n && a[a[i]] != a[i]) {
            int v = a[i];
            a[i] = a[v];
            a[v] = v;
        }
    }
    for (int i = 0; i < n; i++)
        if (a[i] != i) return i;
    return n;
}
```

**Hal kiya hua example.** Labels `1 0 3 3 -1 6` hain, to `n = 6`. Index 0 par 1 hai, jiska ghar index 1 hai, jisme 0 hai. Swap: `0 1 3 3 -1 6`. Index 0 par ab 0 hai, ghar me. Index 1 par 1 hai, ghar me. Index 2 par 3 hai, aur uska ghar, index 3, pehle se 3 rakhta hai. Ruko. Index 3 par 3 hai, ghar me. Index 4 par -1 hai, kachra. Index 5 par 6 hai, jo `n - 1 = 5` se zyada hai, to uska koi ghar nahi. Scan: index 2 par 3 hai, 2 nahi. **Jawab 2 hai.** Tareeka 1 bhi yahi deta hai: 0 label hai, aur in labels ka original jawab 2 hai. Hamne ise seedhi "0, 1, 2, ... try karo" method se bhi check kiya, jo bhi 2 deti hai.

#### Variant 2: wahi jawab, swaps ki jagah signs se

**Task.** Wahi problem O(1) extra space me hal karo, par labels ko idhar-udhar kiye bina. Kuch interviewers ye "mark in place" style maangte hain.

**Idea.** `a[v - 1]` ka sign kahega "number `v` use hua". Pehle har kachre label (0, negative, ya `n` se bada) ko `n + 1` bana do, jo positive hai aur range ke bahar. Phir har label ke liye uski absolute value `v` lo. Agar `v` `1..n` me hai, to `a[v - 1]` ko negative kar do (agar pehle se nahi hai). Ant me, pehla index jo abhi bhi positive hai jawab deta hai.

```cpp
int smallestBySigns(vector<int> a) {
    int n = a.size();
    for (int i = 0; i < n; i++)
        if (a[i] <= 0 || a[i] > n) a[i] = n + 1;
    for (int i = 0; i < n; i++) {
        int v = abs(a[i]);
        if (v <= n && a[v - 1] > 0) a[v - 1] = -a[v - 1];
    }
    for (int i = 0; i < n; i++)
        if (a[i] > 0) return i + 1;
    return n + 1;
}
```

**Hal kiya hua example.** Sample 1, `5 3 7 1 3 -4 2`, `n = 7`. Safai -4 ko 8 bana deti hai: `5 3 7 1 3 8 2`. Ab hum 1 index ek baar me mark karte hain, hamesha `a[i]` ki absolute value `v` padhte hue:

- `i = 0`: `v = 5`, to index 4 negative hota hai: `5 3 7 1 -3 8 2`.
- `i = 1`: `v = 3`, to index 2 negative hota hai: `5 3 -7 1 -3 8 2`.
- `i = 2`: entry `-7` hai, to `v = 7`, aur index 6 negative hota hai: `5 3 -7 1 -3 8 -2`.
- `i = 3`: `v = 1`, to index 0 negative hota hai: `-5 3 -7 1 -3 8 -2`.
- `i = 4`: entry `-3` hai, to `v = 3`, aur index 2 pehle se negative hai. Kuch nahi badalta.
- `i = 5`: `v = 8` range ke bahar hai. Kuch nahi badalta.
- `i = 6`: entry `-2` hai, to `v = 2`, aur index 1 negative hota hai: `-5 -3 -7 1 -3 8 -2`.

Pehli positive entry index 3 par hai. **Jawab 4 hai.** Ye milta hai.

**Kya alag hai?** Hamne kabhi koi label hilaya nahi, par values badli hain: kachra overwrite ho gaya. Har number `abs` se padha jaata hai, kyunki pehle ke steps ne use flip kiya ho sakta hai. Swap method ke muqable, code ko extra safai pass aur har read me `abs` chahiye. Ye ek alag trade hai, muft ka fayda nahi.

#### Variant 3: labels pehle se sorted aur alag hain

**Task.** Labels sorted hain, sab positive hain, aur sab alag hain (jaise order me rakha register). Pehla khaali positive number dhoondho.

**Idea.** Aise array me `a[i] == i + 1` ek prefix ke liye true hai aur uske baad false. Pehla index jahan ye false hai wahi jawab hai. Jo prefix true se false me palatta hai, wo binary search ka classic kaam hai: O(log n).

```cpp
int smallestInSorted(const vector<int>& a) {
    int lo = 0, hi = a.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == mid + 1) lo = mid + 1;
        else hi = mid;
    }
    return lo + 1;
}
```

**Hal kiya hua example.** Labels `1 2 3 5 6 9` hain. Pehla check index 3 par hai (`lo = 0, hi = 6, mid = 3`): `a[3] = 5`, 4 nahi, to `hi = 3`. Agla, `mid = 1`: `a[1] = 2` sahi hai, to `lo = 2`. Agla, `mid = 2`: `a[2] = 3` sahi hai, to `lo = 3`. Ab `lo = hi = 3`. **Jawab 4 hai.** `1 2 3` ke liye, checks "sahi" kehte rehte hain, `lo` 3 tak chadhta hai, aur jawab 4 hai. Hamne ye code 20000 random chhote arrays par brute force se check kiya.

**Ye allowed kyun hai?** `a[i] == i + 1` test tabhi monotone hai jab labels sorted aur alag hon. Agar labels repeat ho sakte hain ya kachra ho sakta hai, to ye nahi hai, aur binary search galat jawab dega. Phir hum main method par wapas aa jaate.

#### Variant 4: 1..n ka har khaali number list karo

**Task.** `1..n` ka har wo number badhte order me print karo jo label nahi hai.

**Idea.** Phase 1 ke baad, `1..n` ke khaali numbers bilkul wo numbers `i + 1` hain, har index `i` ke liye jahan `a[i] != i + 1`. Proof ne yahi dikhaya tha: `a[k - 1] = k` tabhi hota hai jab `k` label ho. To ek aur scan sabko list kar deta hai. Phase 1 wahi rehta hai.

```cpp
vector<int> allFree(vector<int> a) {
    int n = a.size();
    for (int i = 0; i < n; i++) {
        while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
            int v = a[i];
            int j = v - 1;
            a[i] = a[j];
            a[j] = v;
        }
    }
    vector<int> free;
    for (int i = 0; i < n; i++)
        if (a[i] != i + 1) free.push_back(i + 1);
    return free;
}
```

**Hal kiya hua example.** Sample 1 `1 2 3 3 5 -4 7` par khatam hota hai. Index 3 par 4 ki jagah 3 hai, aur index 5 par 6 ki jagah -4 hai. To `1..7` ke khaali numbers **4 aur 6** hain. Ye `all-missing-badges` ke peeche ka idea hai. `n` se upar ke numbers list nahi hote, kyunki hamne unhe dekha nahi.

> **Note:** Dhyan do ki ek proof ne hame 4 hal kiye hue problems diye. Jab tum samajh jaate ho ki ek invariant kyun sahi hai, to naye problems chhote edits hote hain. Jab tum sirf code yaad rakhte ho, to har naya problem naya puzzle lagta hai.

### Aam galtiyan, verdicts ke saath

Har row ek asli bug hai jo learner likh sakta hai. "Verdict" wo hai jo judge kehta hai. Hamne chhote wale chalaye, aur neeche ke outputs asli hain.

| galti | kya hota hai | verdict |
|---|---|---|
| `while` sirf tab rukta hai jab `a[i] == i + 1` | Repeat par swap 2 barabar numbers ko hamesha badalta rehta hai. Sample 1 aur `1 1 1 1 1` kabhi khatam nahi hote. | Time limit exceeded |
| Jawab `n + 1` ki jagah `n` se shuru hota hai | `2 3 1` 3 print karta hai, aur jawab 4 hai. `1..n` ka permutation galat number deta hai. | Wrong answer |
| 0 ko positive label maana gaya (ghar index `v` par) | `1 2 3` 0 print karta hai, aur Sample 1 bhi. Program 0 se shuru karke sabse chhota khaali number dhoondhta hai. | Wrong answer |
| Range check `a[a[i] - 1]` ke baad aata hai | -4 jaisa label `a[-5]` padhta hai. C++ me ye undefined behaviour hai (kachra ya crash). Java me exception aata hai. | Java aur Python me Runtime error; C++ me undefined (kuch inputs par sahi jawab de sakta hai aur kuch par crash) |
| `while` ki jagah `if` | `2 3 4 1` 1 print karta hai, aur jawab 5 hai. Index `i` par aayi value kabhi nahi hilti. | Wrong answer |
| `a[i]` badalne ke baad swap `a[a[i] - 1]` likhta hai | `2 3 1` `3 3 2` ban jaata hai: label 1 kho jaata hai, aur loop hamesha ghoomta hai. | Time limit exceeded |
| Jawab = sabse bada label + 1 | Sample 1 8 print karta hai, aur jawab 4 hai. | Wrong answer |
| Jawab = `n(n+1)/2` minus sum | Sample 1 7 print karta hai, aur jawab 4 hai. | Wrong answer |
| Jawab = positive labels ki ginti + 1 | Sample 1 7 print karta hai, aur jawab 4 hai. | Wrong answer |
| Sort karo, phir `a[i]` ko `i + 1` se compare karo, kachra aur repeats skip kiye bina | Sample 1 sort hokar `-4 1 2 3 3 5 7` banta hai aur 1 print karta hai, aur jawab 4 hai. | Wrong answer |
| 1, 2, 3, ... try karo, har baar poora scan karke | Sahi hai, par `n = 10^5` wale reverse test par lagbhag 5 · 10^9 comparisons. | Time limit exceeded |
| Size `n + 1` ka `seen` array | Jab `1..n` sab use hon to `seen[n + 1]` padha jaata hai. | Java aur Python me Runtime error; C++ me undefined (aksar kismat se pass ho jaata hai, to bug chhup jaata hai) |

Inme se do ko dobara dekhna banta hai.

**Size `n + 1` ka `seen` array.** Indexes 0 se `n` hain. Jab `1..n` sab labels hain, scan `seen[n + 1]` tak pahunchta hai, jo maujood nahi hai. Size `n + 2` hona chahiye, ya scan khatam hone par tumhe khud `n + 1` print karna chahiye. Ye bahut aam off-by-one hai. C++ me ye aur bura hai: `seen[n + 1]` padhna undefined behaviour hai, aur ye chupchaap sahi jawab print kar sakta hai, to tests pass ho sakte hain jabki bug rehta hai.

**Use ke baad range check.** `a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]` aur `a[a[i] - 1] != a[i] && a[i] >= 1 && a[i] <= n` ek jaise nahi hain. 2nd roop me, -4 jaisa label test hone se pehle index ki tarah use ho jaata hai. `&&` ke hisson ka order logic ka hissa hai. Left hissa right hisse ki raksha karta hai. C++ me galat order bhi undefined behaviour hai: 1 sample par sahi jawab de sakta hai aur doosre par crash.

### Related problems

- **`cyclic-sort-roll-calls`** wahi swap-to-home move hai jab values theek `1..n` hon. Agar home index ka idea abhi naya lagta hai, to ise pehle hal karo.
- **`all-missing-badges`** `1..n` ka har khaali number maangta hai, jaise hamare Variant 4 me: swaps ke baad, wo indexes list karo jo apna number nahi rakhte.
- **`two-lost-seat-numbers`** me labels sab alag hain aur theek 2 gayab hain, to jo ginti ki tarkeeben Idea B me fail hui (sum, XOR) wahan chalti hain. In 2 wadon ko hamare wadon se compare karo. Ye bhi dekho ki `all-missing-badges` ka apna optimal signs se mark karta hai, jo hamara Variant 2 hai.

Inhe is order me karo: `cyclic-sort-roll-calls` (sabse aasaan), `all-missing-badges`, `two-lost-seat-numbers`. Phir is problem par wapas aao aur solution yaad se likho.

### Interview follow-ups

**Kya baad me array wapas pehle jaisa karna zaroori hai?**
Sign method (Variant 2) me aakhri `abs()` pass kachre ke alawa har value wapas la deta hai; kachra overwrite ho chuka hota hai. Swap method me original order copy ke bina wapas nahi aa sakta, aur copy O(n) space leti hai.

**Labels stream me aate hain jise store nahi kar sakte. Kya O(1) memory chalegi?**
Nahi. Jawab is par tika hai ki `n` numbers me se kaun dekhe gaye, aur ye `n` bits ki jaankari hai, to har method ko lagbhag `n` bits chahiye. `n + 2` bits ka bitset kaafi hai: `n = 10^5` ke liye sirf lagbhag 12.5 KB.

**Agar labels 10^18 tak ho sakte hon to?**
Method me kuch nahi badalta. Sirf `1..n` ke labels index ki tarah use hote hain, to labels 64-bit me padho aur kisi ko use karne se pehle `n` se compare karo.

**K-th gayab positive number kaise dhoondhoge?**
Swaps chalao, phir wo indexes badhte order me list karo jo apna number nahi rakhte (Variant 4). Agar kam se kam `k` hain, to k-th wala jawab hai. Agar nahi, to jawab `n` ke upar hai, jahan `n` se bade labels abhi bhi use ho sakte hain. Un bade labels ko sort karo aur ginte raho.

**Labels ek-ek karke jud rahe hain, aur har ek ke baad jawab poochha jaata hai. Kya karoge?**
Size `n + 2` ka `seen` array aur ek pointer `p` rakho jo 1 se shuru ho. Jab `1..n` me label `x` aaye, use mark karo. Phir jab tak `seen[p]` true hai, `p` ko upar badhao. Pointer sirf upar jaata hai, kabhi peeche nahi, to saari chaalein milkar O(n) hain, aur har jawab `p` hai.

### Revision card

**Question:** `n` labels (negative, 0, bahut bade, repeat). O(n) time aur O(1) extra space me sabse chhota positive integer dhoondho jo label nahi hai. Tum kya karte ho, aur kaun se 3 jaal ise todte hain?

**Answer:** Jawab `1..n + 1` me hai. Har `v` ko `1..n` se index `v - 1` par swap karo jab tak `a[a[i] - 1] != a[i]`, aur target index pehle nikalo. Phir pehla `i` jahan `a[i] != i + 1` ho `i + 1` deta hai, aur agar aisa koi nahi to jawab `n + 1` hai. Jaal: swaps ko `a[i] == i + 1` par rokna (repeats par hamesha chalne wala loop), `n + 1` bhool jaana, aur 0 ko positive ginna. Size `n + 2` ka `seen` array bhi pass hota hai, O(n) space ke saath.

**Jab tum jin numbers ko dhoondh rahe ho wo 1 se n hain, to array me pehle se unke liye ek slot hai: value ko apna index batane do, aur array apni hi table ban jaata hai.**
