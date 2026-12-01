## Samasya

**`n ≤ 22` parcels ko `k ≤ 8` trucks me aise pack karo ki har truck barabar total wajan le jaaye, aur har parcel poora ek hi truck me jaaye. `YES` aur ek tay kram me pehli packing print karo, ya `NO`. Truck-by-truck search `openTruck(t)` aur `loadTruck(t, start, load)` likho, aur function `packTrucks(w, k)` jo search se pehle ke checks chalata hai.**

```text
Input              Output
8 3                YES
9 4 6 4 5 7 5 8    1 2 3 2 3 1 3 2
```

Total 48 hai, to har truck ko 16 le jaana hai. Truck 1 ko 9 aur 7 wale parcels milte hain. Truck 2 ko 4, 4 aur 8 milte hain. Truck 3 ko 6, 5 aur 5 milte hain. Har truck 16 kg le jaata hai.

## Samasya samjho

Seedhe code par mat koodo. Ye ek hard problem hai, aur zyada kaam ye dekhne me hai ki ek simple search **kyun** bahut dheemi hai aur kaun se cuts surakshit hain.

> **Note:** Is chapter me tumne shayad "split into equal groups" solve kiya hai, jisme zyada se zyada 14 dibbe aur 6 groups the. Yahan 22 tak parcels aur 8 trucks hain. Wahi idea, ek baar me ek dibba rakhna, is size ke kuch inputs par lakhon calls leta hai. To ye problem asal me **search ke kram** aur **pruning** ke baare me hai, kisi naye trick ke baare me nahi.

Statement ko uske **key parts** me todte hain:

- Har parcel **poora** **theek ek** truck me jaata hai.
- **Theek `k`** trucks hain, aur sab **barabar** total le jaate hain.
- Agar packing hai, to hum **ek** print karte hain: ek tay kram me pehli.
- Kram ye hai: parcels **sabse bhaari pehle**, barabar wajan input kram me; trucks unke **pehle parcel** se numbered; truck 1 ki list sabse chhoti, phir truck 2 ki, aur aise hi aage.
- Search **ek baar me ek truck** bharti hai, aur har baad wale parcel ko pehle **andar** phir **bahar** try karti hai.
- Trucks parcels ke **input kram** me print hote hain.
- Agar koi packing nahi, to hum **`NO`** print karte hain.

Koi logic likhne se pehle, un functions ka shape likh lete hain jo hum bharenge:

```cpp
bool openTruck(int t) {
    // base case: t == k - 1, the free parcels are the last truck
    // start truck t with the first free parcel, then call loadTruck
}

bool loadTruck(int t, int start, int load, const vector<int>& freeAfter) {
    // truck full: call openTruck(t + 1)
    // for each later free parcel: cuts, then choose, explore, unchoose
}

vector<int> packTrucks(const vector<int>& w, int k) {
    // checks before the search: total % k, the heaviest parcel
    // sort heaviest first, then call openTruck(0)
}
```

Yahan do functions ek doosre ko bulate hain. `openTruck` ek truck shuru karta hai aur kaam `loadTruck` ko de deta hai. `loadTruck` parcels jodta hai, aur jab uska truck bilkul bhar jaata hai to agle truck ke liye `openTruck` bulata hai. Dono milkar ek hi recursion hain: har call search me ek kadam aur gehri hai.

### Questions about the input

- Kitne parcels? **Zyada se zyada 22.**
- Kitne trucks? **2 se 8 tak.**
- Kya parcels trucks se kam ho sakte hain? **Haan.** Tab koi truck khaali rahega, aur jawab `NO` hai.
- Ek parcel kitna bhaari hai? **1 se 10^6 kg tak.** Koi parcel 0 ka nahi.
- Kya totals `int` me fit hote hain? **Haan**, zyada se zyada `22 · 10^6 = 2.2 · 10^7`.
- Kya wajan sorted hain? **Nahi.** Hum khud sort karte hain.
- Kya wajan repeat ho sakte hain? **Haan**, aur repeats speed ke liye maayne rakhte hain.

### Questions about the output

- Kya kai packings chal sakti hain? **Haan**, aur statement ek chunta hai.
- Kya truck ka number maayne rakhta hai? Hetal ben ke liye **nahi**, judge ke liye **haan**: truck 2 aur truck 3 ki adla-badli se packing wahi rehti hai par printout alag ho jaata hai. To trucks ko theek waise hi number karna hai jaise statement kehta hai.

Ek chhote case par rule dekhte hain. `w = 4 3 3 2 2 2` aur `k = 2` lo, to har truck ko 8 le jaana hai. Line `4 3 3 2 2 2` hai (ye pehle se sorted hai), line positions 1 se 6 tak.

```text
dead end:   truck 1 = positions 1 2      (4 + 3 = 7, and no parcel weighs 1)
packing A:  truck 1 = positions 1 4 5    (4 + 2 + 2 = 8)   truck 2 = positions 2 3 6
packing B:  truck 1 = positions 1 4 6    (4 + 2 + 2 = 8)   truck 2 = positions 2 3 5
packing C:  truck 1 = positions 1 5 6    (4 + 2 + 2 = 8)   truck 2 = positions 2 3 4
```

Pehli line ek dead end hai: 4 + 3 = 7 hai, koi aur parcel jodne se 8 paar ho jaata hai, aur koi parcel 1 ka nahi, to truck 1 me positions 1 aur 2 kabhi saath nahi ho sakti. Teeno asli packings 4 ko 2 wale do parcels ke saath rakhti hain. Unki truck 1 lists `1 4 5`, `1 4 6` aur `1 5 6` hain. Dictionary order me `1 4 5` sabse chhoti hai, to packing A print hoti hai. Input kram me wo `1 2 2 1 1 2` hai.

Dhyan do ki truck 1 me hamesha position 1 hoti hai. Ye kismat nahi hai: statement trucks ko unke pehle parcel se number karta hai, to sabse bhaari parcel wala truck hi truck 1 hai. Wahi rule truck 2 ko us pehle parcel ka truck banata hai jo truck 1 me nahi hai, aur aise hi aage. Har packing ko is tarah theek ek hi tareeke se number kiya ja sakta hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
w = 9 4 6 4 5 7 5 8, k = 3   ->  YES, 1 2 3 2 3 1 3 2
```

**Kyun ye example?** Ye pehla sample hai, aur ye `loadTruck` ki sirf 7 calls me search ka har hissa dikhata hai. Truck 1 turant bhar jaata hai, par truck 2 ko do choices **undo** karni padti hain, aur wo ek parcel **chhod** deta hai kyunki usi wajan ka parcel abhi fail hua tha. Truck 3 ko kabhi search hi nahi karna padta.

```text
w = 9 6 6 3 3 3, k = 3   ->  NO
```

**Kyun ye example?** Ye doosra sample hai. Dono saste checks pass hote hain: 30, 3 ka multiple hai, aur koi parcel 10 se bhaari nahi. Phir bhi jawab `NO` hai, kyunki 9 wale parcel ko sirf 1 wala parcel poora kar sakta hai. Jo search har truck ko pehle free parcel se shuru karti hai wo ye **ek** call me dekh leti hai. Jo search kisi bhi parcel ko truck 1 shuru karne deti hai wo pehle 6 aur 3 se trucks banane ki koshish karti hai aur 9 se baad me milti hai.

```text
w = 22 parcels, every one even, total 21999998, k = 2   ->  NO
```

**Kyun ye example?** Ye ek boundary test hai. Target 10999999 hai, ek odd number, aur even numbers ka sum kabhi odd nahi hota. To koi truck kabhi bilkul nahi bhar sakta, par search odd aur even ke baare me nahi jaanti. `NO` kehne se pehle use bahut saare subsets dekhne padte hain. Ye hamare final program ke liye sabse dheema type ka input hai, aur yahi tay karta hai ki `n` kitna bada ho sakta hai.

### Brute force

Sabse simple sahi idea: line ke har parcel ko 1 se `k` tak ek truck number do, har sambhav tareeke se. Har list ke liye loads jodo. Wo lists rakho jinme saare `k` loads barabar hain. Har rakhi list ke liye har truck ki position list likho, trucks ko unki pehli position ke kram me lagao, aur aisi sabse chhoti key yaad rakho. Aakhir me use print karo.

```python
for labels in product(range(k), repeat=n):
    sums = [0] * k
    for p in range(n):
        sums[labels[p]] += line_w[p]
    if min(sums) == max(sums):
        lists = [[p for p in range(n) if labels[p] == j] for j in range(k)]
        key = sorted(lists)
        # keep the smallest key
```

Ye sahi hai, aur chhote tests par tez program ko **check** karne ka achha tareeka hai. Hamara `brute.py` theek yahi karta hai. Par ye `k^n` lists banata hai. `k = 8` aur `n = 22` ke saath ye `8^22` hai, lagbhag `7.4 · 10^19`. `10^9` lists per second par bhi isme hazaaron saal lagenge.

Ye apna zyada kaam ek bewakoofi bhare tareeke se bhi barbaad karta hai. Ye kuch bhi check karne se pehle 22 truck numbers ki poori list banata hai. Jo list target 16 hone par 9 aur 8 ko ek truck me daalti hai wo doosre parcel se hi mar chuki hai, par brute force phir bhi uske saare `8^20` ant banata hai. Backtracking theek yahi theek karti hai: **har kadam par rules check karo**, aur branch ko tabhi rok do jab wo koi rule tode.

### Optimal

**Pehli koshish: ek baar me ek parcel.** Natural pehla idea wahi hai jo "split into equal groups" me tha. Line ke saath neeche chalo aur har parcel ko ek truck do: truck 1, 2, ..., `k` try karo, jo truck target paar kare use chhodo, aur sirf pehla khaali truck try karo (saare khaali trucks ek jaise hain). Choose, explore, undo.

Wo search sahi hai. Pehle sample par wo 18 calls karti hai. To chalo use ek bade input par try karte hain: 22 parcels jinke wajan 900000 aur 1000000 ke beech hain, `k = 8`, aur ek total jise 8 divide karta hai. Har truck ko lagbhag 2.8 parcels le jaane hain, to use theek teen aise parcels chahiye jinka sum bilkul target ho. Random wajan ke saath aksar aisi koi tikdi hoti hi nahi, to jawab `NO` hai.

```text
one parcel at a time:   5713110 calls   (about 4 seconds in Python)
one truck at a time:         21 calls
```

Itna fark kyun? Parcel-by-parcel search pehle 16 parcels ko 8 trucks me baant deti hai, har truck me do, isse pehle ki kisi truck ko teesra parcel mile. Tabhi use pata chalta hai ki koi teesra parcel theek fit nahi hota. Phir wo ek parcel peeche jaati hai, doosra bantwara try karti hai, usi der wali jagah par phir fail hoti hai, aur aise hi lakhon baar. Failure shuru se wahan tha: sabse bhaari parcel kisi bhare truck ka pehla parcel nahi ban sakta. Par search use bilkul aakhir me dekhti hai.

Ye galat mod hai, aur iska sabak lesson ka ordering rule hai: **sabse mushkil faisla pehle lo**. Sudoku me iska matlab tha "sabse kam choices wala cell bharo". Yahan iska matlab hai: agla truck shuru karne se pehle ek truck poora karo. Jo truck bhar nahi sakta wo turant pakda jaata hai, jab search abhi uthli hai.

**Search, ek baar me ek truck.** Plan ye hai.

1. Check karo ki `k` total ko divide karta hai, aur `target = total / k` set karo. Check karo ki koi parcel `target` se bhaari nahi.
2. Parcels ko sabse bhaari pehle sort karo. Barabar wajan apna input kram rakhte hain. Line ke wajan ko `line_w[0], line_w[1], ..., line_w[n - 1]` kaho, to line index `p` statement ki position `p + 1` hai.
3. `openTruck(t)` line ka **pehla free parcel** leta hai aur use truck `t` me daalta hai. Phir wo `loadTruck(t, first + 1, its weight)` bulata hai.
4. `loadTruck(t, start, load)` line indices `p = start, start + 1, ...` par chalta hai. Jo free parcel fit hota hai, use wo **choose** karta hai (used mark karta hai, wajan jodta hai), `loadTruck(t, p + 1, load + x)` se **explore** karta hai, aur fail hone par use **undo** karke aage badhta hai, matlab parcel bahar chhoot jaata hai.
5. Jab `load == target`, truck bhar gaya, aur `loadTruck` `openTruck(t + 1)` bulata hai.
6. Jab `t == k - 1`, pehle `k - 1` trucks bhar chuke hain. Free parcels ka wajan `k · target − (k − 1) · target = target` hai, to wahi aakhri truck hain, aur kaam ho gaya.

Step 6 ek muft cut hai: hum aakhri truck kabhi search nahi karte. `k = 2` ke saath poori search bas "sabse bhaari parcel wala ek subset dhoondho jiska sum `target` ho" hai.

**Pehli mili packing hi wo kyun hai jo print karni hai.** Yahan dhyan dena zaroori hai, kyunki judge ek exact jawab check karta hai. Chalo ise teen chhote kadmon me prove karte hain.

Pehla, dekho `loadTruck` truck 1 ki lists kis kram me try karta hai. Har baad wale parcel ke liye wo pehle **andar** phir **bahar** try karta hai. Truck 1 ki do lists `A` aur `B` lo jo kisi line index tak same hain aur pehli baar index `q` par alag hoti hain, jahan `A` me `q` hai aur `B` me nahi. Search common shuruaat tak pahunchti hai, phir "q in" (jo `A` tak le jaata hai) ko "q out" (jo `B` tak le jaata hai) se pehle try karti hai. To `A` pehle milti hai. Dictionary order me bhi `A` chhoti hai: pehle fark par `A` me `q` hai aur `B` me koi bada index. Ek list kabhi doosri ki shuruaat nahi ho sakti, kyunki dono ka sum `target` hai aur har wajan positive hai. To search truck 1 ki lists **dictionary order me** milti hai.

Doosra, yahi baat truck 2 ke liye sach hai jab truck 1 fix ho, truck 3 ke liye jab truck 1 aur 2 fix hon, aur aise hi aage. Aur `openTruck` truck `t` ko hamesha pehle free parcel se shuru karta hai, jo theek waise hi hai jaise statement trucks ko number karta hai. To bina kisi cut ke, search poori packings ko theek statement ke kram me milti hai: sabse chhoti truck 1 list pehle, barabari truck 2 se tootti hai, aur aise hi aage. Pehli poori packing jo use milti hai wahi jawab hai.

Teesra, neeche jo bhi cut hum jodte hain wo sirf aisi branches hatata hai jinme **koi** poori packing nahi. Khaali branch hatane se ye nahi badalta ki kaun si packing pehle aati hai. To saare cuts ke saath mili pehli packing bhi jawab hi hai.

Teesre kadam ka matlab hai ki har cut ko ek proof chahiye ki wo sirf khaali branches phenkta hai. Chalo ek-ek karke dekhte hain, har ek kitni calls bachata hai uske saath.

**Cut 1: symmetry, naya truck pehle free parcel se shuru hota hai.** Trucks khud saare ek jaise hain. Do trucks ke naam badalne se packing nahi badalti. Agar hum truck `t` ko **kisi bhi** free parcel se shuru karne dein, to search trucks ke har kram ke liye trucks ka wahi set dobara banati hai. Ek `NO` input par haar maanne se pehle use un saare kramon ko dekhna padta hai.

Pehle free parcel se shuru karna sirf ek cut nahi; ye jawab ki definition ka hissa hai, kyunki statement trucks ko unke pehle parcel se number karta hai. Aur ye bahut taakatwar hai. Wo anti test lo jisme ek parcel `target − 1` ka hai, koi parcel 1 ka nahi, aur baaki 21 parcels alag-alag chhote wajan ke hain jo hazaaron tareekon se bhare trucks bana sakte hain.

```text
with the first-free-parcel rule:      1 call     (the heaviest parcel can never be topped up)
any free parcel may start a truck:    over 20000000 calls
```

`target − 1` wala parcel sabse bhaari hai, to wahi pehla free parcel hai, to truck 1 usi se shuru hota hai. `loadTruck` dekhta hai ki sirf 1 wajan ka parcel fit hoga, aisa koi nahi, aur jawab `NO` ek call ke baad aa jaata hai. Rule ke bina search pehle chhote parcels se truck 1 har sambhav tareeke se banati hai, phir truck 2, phir truck 3, har kram me, aur bhaari parcel se sirf phir fail hone ke liye milti hai. Hamara wrong solution `wrong-no-symmetry.py` yahi karta hai aur TLE paata hai.

**Cut 2: barabar wajan.** Maan lo ek kadam par, `loadTruck` ki ek call ke andar, index `p` wala parcel jiska wajan `x` hai truck me try hua aur fail hua. Usi loop me aage hume index `p'` par usi wajan `x` ka free parcel milta hai. Use try karna bekaar hai.

Proof: maan lo branch "`p'` andar, `p` bahar" me koi poori packing hai. Usme `p` kisi baad wale truck me hai. `p` aur `p'` ki adla-badli karo: dono ka wajan same hai, to har load wahi rehta hai, aur nateeja branch "`p` andar" me ek poori packing hai, jise humne abhi search kiya aur khaali paaya. Aisa ho nahi sakta, to branch "`p'` andar" bhi khaali hai.

Code me ye ek variable hai, `tried`, jo is kadam par aakhri fail hue parcel ka wajan yaad rakhta hai. Barabar wajan line me ek doosre ke paas khade hote hain, kyunki line sorted hai, to aakhri fail hue wajan se compare karna kaafi hai. Pehle sample me ye cut truck 2 me 5 wala doosra parcel chhod deta hai.

**Cut 3: bound.** Truck ka loop shuru hone se pehle `openTruck` `freeAfter[p]` nikalta hai: line indices `p, p + 1, ..., n − 1` par free parcels ka total wajan. Loop me, agar `load + freeAfter[p] < target`, to yahan se aage ke saare free parcels lene par bhi truck nahi bharega. Aur bade `p` ke liye free wajan aur bhi kam hai. Isliye hum loop se `break` karte hain, sirf `continue` nahi.

Truck ke andar gehre jaakar bhi array sahi kyun hai? Truck hamesha current `p` se **pehle** ke indices par hi parcels jodta hai, kyunki har call `p + 1` se shuru hoti hai. To `p` aur uske baad ke parcels abhi theek tab free hain jab wo truck khulne ke waqt free the. Isi wajah se har truck ka **apna** array hona chahiye: agla truck naya array banata hai, aur jab search is truck par wapas aati hai, to use purana hi dikhna chahiye. Hamara wrong solution `wrong-shared-free-after.java` ek shared array rakhta hai, backtrack ke baad naye truck ke numbers padhta hai, bahut jaldi ruk jaata hai aur kuch `YES` inputs par `NO` print karta hai.

`k = 2` wale even-weights test par zyada kaam bound karta hai:

```text
all cuts:              238616 calls
all cuts but the bound: 810017 calls
no cuts at all:        2097152 calls   (2^21: every subset of the other 21 parcels)
```

**Cut 4: exact fit ke baad fail fast.** Maan lo wajan `x` wale parcel `p` ne truck ko bilkul bhar diya (`load + x == target`), aur branch phir bhi fail hui: baad ke trucks pack nahi ho sake. Tab is kadam par koi aur choice kaam nahi kar sakti, isliye hum `break` karte hain.

Proof: maan lo is call me koi aur poori packing hai, jahan truck `p` ki jagah baad ke parcels ke ek set `S` se poora hota hai. `S` ka sum theek `x` hai, kyunki `S` aur `p` dono ek hi gap `target − load` bharte hain. Parcel `p` kisi baad wale truck me baitha hai. Inki adla-badli karo: `p` ko is truck me rakho aur `S` ke parcels us truck me jahan `p` tha. Dono loads wahi rehte hain, to ye truck me `p` wali ek poori packing hai, usi branch ke andar jise humne abhi search kiya aur khaali paaya. Aisa ho nahi sakta, to koi aur packing thi hi nahi.

**Cut 5: capacity.** Kabhi aisa parcel mat jodo jisse `load + x > target` ho. Ye har backtracking problem ka seedha rule check hai, "is queen par attack hai" jaisa. Dhyan do ki ye `continue` hai, `break` nahi: line me aage ka halka parcel abhi bhi fit ho sakta hai.

**Search se pehle ke checks.** Agar `total % k != 0`, to koi packing nahi. Agar sabse bhaari parcel `target` se zyada hai, to wo kisi truck me fit nahi hota. Dono checks input par ek pass lete hain aur kai `NO` cases ka jawab zero calls me de dete hain. Ye step 6 ke shortcut ki bhi raksha karte hain: "free parcels aakhri truck bante hain" tabhi sach hai jab `k · target` sach me total ke barabar ho.

**Pehle sample ka hand run.** Line ye hai:

```text
line index p:   0  1  2  3  4  5  6  7
line_w[p]:      9  8  7  6  5  5  4  4
input parcel:   1  8  6  3  5  7  2  4
target = 16
```

Ye rahe frames, us kram me jisme wo chalte hain. Har `loadTruck` line ek call hai.

```text
openTruck(0)              first free = 0 (9)        truck 1: 9
  loadTruck(0, 1, 9)      p=1: 9+8=17 > 16, skip
                          p=2: 9+7=16, choose 7
    loadTruck(0, 3, 16)   full -> openTruck(1)
      openTruck(1)        first free = 1 (8)        truck 2: 8
        loadTruck(1, 2, 8)    p=2 used
                              p=3: 8+6=14, choose 6
          loadTruck(1, 4, 14)  p=4,5: 19 > 16; p=6,7: 18 > 16 -> return false
                              undo 6, tried = 6
                              p=4: 8+5=13, choose 5
          loadTruck(1, 5, 13)  p=5: 18 > 16; p=6,7: 17 > 16 -> return false
                              undo 5, tried = 5
                              p=5: weight 5 == tried, skip
                              p=6: 8+4=12, choose 4
          loadTruck(1, 7, 12)  p=7: 12+4=16, choose 4
            loadTruck(1, 8, 16)  full -> openTruck(2)
              openTruck(2)     t == k - 1: free 3, 4, 5 (6, 5, 5) are truck 3 -> true
```

Ye `loadTruck` ki 7 calls hain. Base case ka `true` har frame se hota hua upar jaata hai, aur raaste me koi kuch undo nahi karta, kyunki har frame apni call ke `true` lautate hi lautta hai. Line index se padho to trucks `1 2 1 3 3 3 2 2` hain. Input kram me (parcel 1 line index 0 hai, parcel 2 line index 6 hai, aur aise hi aage) ye `1 2 3 2 3 1 3 2` hai, expected output.

**Recursion tree.** Yahi search ek tree ki tarah. Har node ek choice hai; `x` mari hui branch dikhata hai.

```text
truck 1: [9]
  +7 -> 16 full
    truck 2: [8]
      +6 -> 14
        (nothing fits)          x
      +5 -> 13
        (nothing fits)          x
      +5 (same weight as a failure)   skipped
      +4 -> 12
        +4 -> 16 full
          truck 3 = the rest: 6 5 5   done
```

Dekho ye kitna chhota hai. Barabar-wajan cut ke bina doosre 5 ke neeche ek aur mari branch hoti. Pehle-free-parcel rule ke bina truck 2 kisi bhi free parcel se shuru ho sakta tha, aur tree me har shuruaat ki ek top branch hoti.

**Doosra sample, haath se.** Line `9 6 6 3 3 3` hai aur target 10 hai. `openTruck(0)` 9 ko truck 1 me daalta hai, aur `loadTruck(0, 1, 9)` apna loop shuru karta hai. Bound pass hota hai (`9 + 21 ≥ 10`). Har 6 se 15 banega aur har 3 se 12, to capacity check paanchon parcels chhod deta hai, loop khatam hota hai, aur call `false` lautati hai. `openTruck(0)` 9 ko undo karke `false` lautata hai, aur `packTrucks` `NO` print karta hai. Kul `loadTruck` ki ek call. Aur kuch try nahi hota, aur karne ki zaroorat bhi nahi: pehle-free-parcel rule se truck 1 me 9 **hona hi chahiye**, to yahan ki failure poore input ki failure hai.

**Kya line ka kram maayne rakhta hai?** Haan, teen tareekon se. Sabse bhaari pehle jaane se capacity check jaldi kaatta hai: jo bada parcel fit nahi hota wo chhoton se pehle dikh jaata hai. Ye Cut 2 ko aasaan banata hai, kyunki barabar wajan saath khade hote hain. Aur ye pehle free parcel ko rakhne me **sabse mushkil** banata hai, to jo truck band nahi ho sakta wo tree ke upar hi pakda jaata hai. Iska size dekhne ke liye humne wahi search line ko sabse halke pehle sort karke chalayi (sirf calls ginne ke liye; ye alag packing print karegi):

```text
test                         heaviest first   lightest first
even weights, k = 2                  238616           417367
multiples of 2, k = 4                  1104            49919
one heavy parcel, k = 5                   1          7906282
random YES input, k = 2                2345            46396
random YES input, k = 8                  25             4868
```

Jo bhaari parcel top up nahi ho sakta wo sabse saaf case hai. Sabse bhaari pehle, wo truck 1 kholta hai aur turant fail hota hai. Sabse halke pehle, wo line ka aakhri parcel hai, to search pehle baaki sab kuch lakhon tareekon se pack karti hai, aur usse sirf aakhir me milti hai. Kram ye bhi tay karta hai ki kaun sa jawab print hoga, to waise bhi ise badalna hamare haath me nahi: statement aur search dono is par sehmat hain, aur upar ka proof isi par tika hai.

**Recursion kitni gehri jaati hai?** Har parcel zyada se zyada ek `loadTruck` frame jodta hai aur har truck ek `openTruck` frame, to depth zyada se zyada `n + k + 1 ≤ 31` hai. Ye har language ke liye chhoti hai, to hume bade stack ya thread ki zaroorat nahi.

## Code likho

Hum `openTruck` aur `loadTruck` upar jaise likhte hain, aur `packTrucks` checks chalata hai, sort karta hai, `openTruck(0)` bulata hai, aur line kram ko wapas input kram me badalta hai. Line ke wajan `line_w` me rakhe hain (C++, Java aur JavaScript me: `lineW`, kyunki C++ me `ws` naam ka global `std::ws` se takrata). Array `used` truck me pahunch chuke parcels mark karta hai, aur `truck` har line index ka truck number rakhta hai.

[[code-tabs]]

Kuch lines dobara dekhne layak hain.

- `free_after` `openTruck` ke andar banta hai aur us truck ki har `loadTruck` call ko neeche diya jaata hai. Har truck ki apni copy hai. Upar wale shared-array bug ka yahi ilaaj hai.
- `loadTruck` me bound check `used` check se **pehle** aata hai. Ye `break` hai, to ise tab bhi chalna chahiye jab `p` khud used ho: `p` se aage ka free wajan maayne rakhta hai, `p` wala parcel nahi.
- `tried` `-1` se shuru hota hai, jiske barabar koi wajan nahi. Ye sirf failure ke **baad** set hota hai, to capacity ki wajah se chhoota parcel apne barabar judwaan ko nahi rokta. Wo judwaan bhi fit nahi hoga, par ye capacity check ko kehne dene me kuch kharch nahi.
- Undo `used[p]` aur `truck[p]` dono reset karta hai. Search ke liye sirf `used` maayne rakhta hai, par saaf `truck` array neeche wale dry run ko padhna aasaan banata hai.
- Java me `Integer[]` par `Arrays.sort` stable hai, to barabar wajan apna input kram rakhte hain. C me hum insertion sort karte hain, jo bhi stable hai aur 22 numbers ke liye kaafi tez. JavaScript me comparator barabari ko index se todta hai, to kram un engines par bhi fix hai jinka sort stable nahi.

> **Note:** Functions jaise hi ek packing poori hoti hai `true` lautate hain, aur upar ka har frame turant lautta hai. Isi se **pehli** packing print hoti hai. Jo search packings ginne ya unki tulna karne ke liye chalti rehti, use kahin zyada calls chahiye hoti aur yahan kuch haasil nahi hota.

## Jaancho aur seekho

Chalo pehle sample par search dekhte hain. Array `truck` line index se dikhaya gaya hai, to pehla cell 9 wala parcel hai.

[[visual:equal-loads-dry-run]]

**Sanity checks.** Kisi run par bharosa karne se pehle uske output par haath se teen cheezein check karo:

- Har number 1 aur `k` ke beech hai, aur har truck number kam se kam ek baar aata hai.
- Input se jode gaye loads sab `total / k` ke barabar hain.
- Sabse-bhaari-pehle line me har truck ka pehla parcel truck ke kram me aata hai: truck 1 ka pehla parcel truck 2 ke pehle parcel se pehle, aur aise hi aage.

Pehle do galat packing pakadte hain. Teesra sahi packing ko galat numbers ke saath pakadta hai, jise judge bhi galat maanta hai.

### What is the time complexity?

Worst case me backtracking exponential hai: parcels baantne ke `k^n` tak tareeke ho sakte hain, aur cuts ke saath bhi hum koi chhota bound prove nahi kar sakte. Hum ye keh sakte hain: search se pehle ke checks `O(n)` lete hain, sorting `O(n log n)`, har `openTruck` apne `freeAfter` array ke liye `O(n)`, aur har `loadTruck` call apne loop ke liye `O(n)`. Asli kharch **calls ki ginti** hai. Time complexity ko isi ginti se samjho.

To humne use naapa. Humne dheeme inputs ke liye ek lambi random search chalayi, ek baar me kuch wajan badalte hue aur jab bhi call count badha tab badlaav rakhte hue. Jo sabse bura input mila usme `k = 3` aur 1000 se kam ke 22 wajan hain, aur use `loadTruck` ki lagbhag `5 · 10^5` calls chahiye: Python me lagbhag chauthai second. Wo hamare boundary tests me hai. Mushkil inputs hamesha chhote `k` wale `NO` cases hote hain, jaise "har wajan even, target odd" wala type, kyunki tab trucks baar-baar lagbhag band hote hain aur search ko bahut saare subsets dekhne padte hain. Isi wajah se `n` 22 par rukta hai: 24 parcels ke saath wahi types ke input ko lagbhag chaar guna calls chahiye.

### What is the space complexity?

Line, `used` aur `truck` ke liye `O(n)`. Har khula truck `n + 1` numbers ka apna `freeAfter` array rakhta hai, aur stack par ek saath zyada se zyada `k` trucks khule hote hain, to ye `O(n · k)` jodta hai. Stack zyada se zyada 31 frames gehra hai.

### Interesting observations

- **Base case ek truck pehle hai.** Hum aakhri truck kabhi search nahi karte, kyunki jaise hi `k − 1` trucks bhar jaate hain baaki ka wajan theek `target` hona hi chahiye. Ye ek line search ka poora ek level hata deti hai, aur `k = 2` ke liye iska matlab hai ki hum sirf ek subset dhoondhte hain.
- **Har cut ek exchange argument hai.** Barabar-wajan cut do barabar parcels ki adla-badli karta hai; fail-fast cut ek parcel ko usi wajan ke set se badalta hai; symmetry rule poore trucks badalta hai. Agar tum aisi adla-badli dhoondh lo jo chhodi gayi branch ki kisi bhi packing ko pehle se search ki gayi branch ki packing bana de, to cut surakshit hai.
- **Jawab ka kram aur search ka kram ek hi cheez hain.** Humne koi rule bana kar phir use dhoondha nahi. Humne pehle search likhi aur uske pehle jawab ko shabdon me bataya. Jab bhi problem "koi bhi print karo" kahe par judge ko ek fix jawab chahiye, ye achhi aadat hai.
- **`k = 2` ke saath ye subset-sum ka sawaal hai.** Truck 1 me sabse bhaari parcel plus kuch baad ke parcels hain jinka sum `target − line_w[0]` hai, aur baaki truck 2 hai. To `k = 2` ke sabse dheeme inputs theek wahi hain jo "kya is sum wala subset hai" ke liye dheeme hain: milte-julte wajan ke bahut parcels aur ek sum jo kabhi nahi lagta. Bade `k` me trucks chhote hote hain aur jaldi band hote hain, isliye wo inputs tez hain.
- **Truck-by-truck ek ordering heuristic hai.** Ye lesson ke sudoku wala "sabse kam choices pehle" idea hai. Sabse bhaari free parcel ke paas apna truck poora karne wale sabse kam saathi hote hain, to hum uska truck pehle tay karte hain.

### How we checked the prunes

Ye rahe hamare kuch tests par `loadTruck` ke call counts, saare cuts ke saath aur ek baar me ek cut hata kar.

```text
test                         all cuts   no symmetry   no bound   no cuts at all
first sample (k = 3)                7             9          7               10
second sample (k = 3)               1             4          1               17
even weights, k = 2            238616        522985     810017          2097152
multiples of 2, k = 4            1104          6619      12719           113719
one heavy parcel, k = 5             1    > 20000000          1       > 20000000
near-equal weights, k = 8          21           231         22              254
```

Barabar-wajan cut aur fail-fast cut in tests par kam badlaav laate hain, par har ek doosre inputs ko bachata hai: barabar wajan tab maayne rakhte hain jab bahut parcels ka wajan same ho, aur fail-fast tab jab ek truck kai tareekon se band ho par agla truck kabhi nahi. Hamara brute force sainkdon chhote random inputs par reference se sehmat raha, jo is proof ko bhi check karta hai ki pehli mili packing hi sabse chhoti hai.

### Common mistakes

- **`total % k` check nahi.** Neeche round kiye target aur "baaki aakhri truck hai" shortcut ke saath, search `5 4 2` aur `k = 2` ke liye `YES` print karti hai: truck 1 me 5 hai, aur "baaki" 6 ka hai. (`wrong-no-mod-check.py`)
- **Aise judwaan ko chhodna jo kabhi try hi nahi hua.** "skip `p` if `line_w[p] == line_w[p − 1]`" likhna Cut 2 jaisa dikhta hai, par agar parcel `p − 1` pehle se kisi pichhle truck me baitha hai to wo is kadam par kabhi try nahi hua, aur ek asli packing kho jaati hai. (`wrong-skip-same-as-previous.cpp`)
- **Ek shared bound array.** Agla truck use overwrite karta hai, aur backtrack ke baad purana truck galat free wajan padhta hai aur bahut jaldi ruk jaata hai. (`wrong-shared-free-after.java`)
- **Symmetry rule nahi.** Jawab sahi, par `NO` inputs wahi fail hone wali search trucks ke har kram ke liye dohraate hain. (`wrong-no-symmetry.py`, TLE)
- **Pehle parcel ko undo karna bhoolna** jab poora truck fail ho, to parcel used mark rehta hai aur baad ke trucks use kabhi nahi le paate.
- **Line kram me print karna** input kram ki jagah, ya trucks ko kisi aur shuruaat se bhare jaane ke kram me number karna.

Chalo judwaan bug ko hamare edge test `7 3` par dekhte hain jiske wajan `1 2 3 3 1 1 1` hain. Target 4 hai aur line `3 3 2 1 1 1 1` hai. Truck 1 pehle 3 se khulta hai; doosra 3 aur 2 fit nahi hote, aur pehla 1 (line index 3) use 4 par band kar deta hai. Truck 2 doosre 3 (line index 1) se khulta hai, to uska loop index 2 se shuru hota hai. 2 fit nahi hota. Index 3 used hai. Ab bug: index 4 par buggy line index 3 se compare karti hai, same wajan 1 dekhti hai, aur chhod deti hai, jabki index 3 truck 1 me hai aur truck 2 ke liye kabhi try nahi hua. Indices 5 aur 6 bhi aise hi chhoot jaate hain. Truck 2 fail hota hai, aur kyunki 1 ne truck 1 ko bilkul bhara tha, fail-fast cut truck 1 ko bhi rok deta hai. Program `NO` print karta hai. Sahi search truck 2 ke liye index 4 leti hai aur truck 3 ke liye `2 1 1` chhodti hai: `YES` aur `1 3 1 2 2 3 3`. Sabak: barabar-wajan cut ko us parcel se compare karna chahiye jo **is kadam par try hua**, aur variable `tried` theek yahi yaad rakhta hai.

### Edge cases our tests check

- Ek parcel aur do trucks; do barabar parcels; `k = 2` ke saath odd total.
- Ek parcel jo theek target ke barabar hai, aur ek jo usse bhaari hai.
- Parcels se zyada trucks, aur alag parcels ke saath `k = n`.
- Saare parcels barabar; 1 se 8 tak numbers chaar jodon me.
- Aise inputs jahan barabar judwaan kisi pichhle truck me baitha hai (C++ wrong solution ke liye).
- Sabse bada `n` aur wajan: `10^6` ke 22 parcels, aur even-weights wala `NO` case.
- 2 se 8 tak har `k` ke random `YES` inputs, aur wo inputs jo shared-array bug ko pakadte hain.
- Anti tests: chhe "ek bhaari parcel" inputs jahan symmetry rule ke bina search ko `2 · 10^7` se zyada calls chahiye, teen "multiples, odd target" inputs jo reference ke liye dheeme hain, aur `k = 8` wala ek near-equal input jo ek-ek-parcel search ko maar deta hai.

### Interview follow-ups

- **"Packings gino."** Tab tum pehli par nahi ruk sakte. Symmetry rule rakho, taaki har packing ek baar gini jaaye, par fail-fast cut hata do, jo maanta hai ki hume sirf ye jaanna hai ki ek hai ya nahi. Kahin zyada calls ki ummeed rakho.
- **"`n` 40 hai."** Worst inputs ke liye simple backtracking bahut dheemi hai. Agle chapters dikhate hain ki kaise yaad rakhein ki parcels ke kaun se sets pehle fail ho chuke hain (used parcels ka bitmask), jo baar-baar ki failures ko ek lookup me badal deta hai.
- **"Trucks ki capacities alag hain."** Symmetry rule badalta hai: sirf same capacity wale trucks ek jaise hain, to pehle-free-parcel rule barabar trucks ke har group ke andar lagta hai.
- **"Sabse bhaari truck ko kam se kam karo."** Ye alag problem hai: sabse bade load par binary search, aur har guess ke liye isi jaisa ek backtracking check, exact target ki jagah capacity ke saath.

**Reflection: tez search zyaadatar achhe kram wali search hoti hai. Sabse mushkil cheez pehle tay karo, har cut ko ek adla-badli se prove karo, aur search ko khud tay karne do ki wo kaun sa jawab print karti hai.**
