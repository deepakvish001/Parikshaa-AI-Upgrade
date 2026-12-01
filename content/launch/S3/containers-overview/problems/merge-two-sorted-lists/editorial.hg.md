## Samasya

**Tumhe 2 lists milti hain, har ek chhote se bade tak sorted. Unke saare numbers 1 sorted line me print karo, repeats samet.**

```
Input:
4 3
-20 5 5 300
-7 5 1000

Output:
-20 -7 5 5 5 300 1000
```

2 lists −20 aur −7 se shuru hoti hain. −20 chhota hai, to wo pehle aata hai. Ab fronts 5 aur −7 hain, aur −7 agla hai. Phir Jaipur se 5, Jaipur se phir 5, aur Ajmer se 5: teeno, yani 3 paanch rehte hain. Uske baad 300 aur 1000 aate hain.

## Samasya samjho

2 sorted lists ko merge karna programming ke sabse kaam ke chhote skills me se ek hai. Ye merge sort ka dil hai, aur jab bhi data ki 2 sorted dhaarayein milti hain, ye dikhta hai. Chalo statement dheere padhte hain.

> **Note:** Interview me poochho: "Kya list khaali ho sakti hai?" aur "Kya numbers repeat ho sakte hain?" Yahan dono jawab haan hain. Har ek alag laaparwah hal ko todta hai, isliye ek line likhne se pehle ye jaanna faayde ka hai.

Statement ko tod kar dekho:

- **2 lists hain, Jaipur se `a` aur Ajmer se `b`.** Numbers padhne se pehle hum unke size `n` aur `m` jaante hain.
- **Har list pehle se sorted hai.** Chhote se bade tak. Ye samasya ka diya hua tohfa hai.
- **Hum dono lists ka har number print karte hain.** Kuch nahi hataya jaata, repeats bhi nahi.
- **Output sorted hai.** Chhote se bade tak, 1 line me.
- **List khaali ho sakti hai.** Tab uski input line khaali hai, aur jawab bas doosri list hai.

Hal pata nahi, par dhaancha pata hai:

```
read a (n numbers) and b (m numbers)
build 1 sorted line from both
print it
```

### Input ke sawaal

- Lists kitni lambi? **Har ek 0 se 4 · 10^4 tak, aur kul kam se kam 1 number.**
- Numbers kitne bade? **−10^9 se 10^9 tak.** Ye `int` me aate hain, jiski limit lagbhag 2.1 · 10^9 hai. Hum yahan numbers jodte nahi, sirf compare karte hain, isliye kuch overflow nahi ho sakta.
- Kya lists sach me sorted hain? **Haan, har baar.** Hum ispar bharosa kar sakte hain.
- Khaali list kaise di jaati hai? **Khaali line ke roop me.** Agar hum numbers tokens ki tarah padhein, to khaali line bas koi token nahi deti.

### Output ke sawaal

- Kitne numbers? **Theek `n + m`.**
- Kya jawab unique hai? **Haan.** Barabar numbers print hone par ek jaise dikhte hain, isliye farak nahi padta ki tie kis list se aaya.

To humein 2 sorted lists ko 1 me jodne ka tez tareeka chahiye. Chalo dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote jode haath se merge karte hain.

**Example 1:** a = `−20 5 5 300`, b = `−7 5 1000` → `−20 −7 5 5 5 300 1000`.

**Kyun ye example?** Isme 1 list ke andar bhi repeats hain aur dono lists ke beech bhi. Jo hal duplicates hata deta hai, ya tie ki sirf 1 copy rakhta hai, wo yahan fail hota hai.

**Example 2:** a = `1 3 5`, b = `2 4 6` → `1 2 3 4 5 6`.

**Kyun ye example?** Lists baari baari aati hain. Jawab har ek kadam par `a` aur `b` ke beech badalta hai. Jo hal 1 list ke lambe tukde ek saath copy karta hai, wo yahan fail hota hai.

**Example 3:** a khaali hai, b = `4 8 15` → `4 8 15`.

**Kyun ye example?** 1 list me shuru se kuch nahi hai. Jo hal bina jaanche `a[0]` padhta hai, wo kuch print karne se pehle hi crash ho jaata hai.

Humne haath se merge kaise kiya? Har list ke pehle number par ek ungli rakhi. Ungliyon ke neeche ke 2 numbers compare kiye, chhota likha, aur wahi ungli 1 kadam right badhayi. Jab 1 ungli apni list ke end se gir gayi, to doosri ungli ke baad ka sab copy kar diya.

2 fronts me chhota hamesha sahi agla number kyun hai? List `a` dekho. Wo sorted hai, to uska front uska sabse chhota bacha number hai. `b` ke liye bhi yahi sach hai. Har abhi tak na likha number ya to `a` me hai, yani kam se kam `a` ke front jitna, ya `b` me hai, yani kam se kam `b` ke front jitna. To kul milake sabse chhota bacha number 2 fronts me chhota wala hai. Use likhne aur wo ungli badhane ke baad jo bachta hai wo phir 2 sorted lists hain, aur wahi tark phir chalta hai. Yahi poora proof hai.

Observations:

- Hum hamesha sirf 2 numbers dekhte hain: `a` ke bache hisse ka front aur `b` ka.
- Har kadam theek 1 number likhta hai aur theek 1 ungli badhata hai.
- Jab 1 list khatam ho, doosri list ka baaki pehle se sorted hai. Hum use waise hi copy karte hain.

### Brute force

Sabse aasaan sahi code merge ke baare me sochta hi nahi:

```
all = a + b          # put both lists together
sort(all)
print all
```

Ye saaf taur par sahi hai: numbers kisi bhi order me aayein, sort unhe theek kar deta hai. Python me ye 2 lines hai. n + m = 8 · 10^4 numbers ke saath library sort lagbhag 8 · 10^4 · 17 ≈ 1.4 · 10^6 comparisons karta hai. Yahan ye asal me kaafi tez hai.

To ruk kyun na jaayein? Kyunki ye samasya ka diya hua phenk deta hai. Dono lists sorted hain, aur sort iska use nahi karta. Iska kharcha O((n + m) log (n + m)) hai, jabki ungli wala tareeka O(n + m) leta hai. Bahut badi lists ke liye, ya jab ye merge kisi bade program ke andar laakhon baar chale, ye farak asli hai. Jaise merge sort baar baar merge karta hai. Agar har merge shuru se sort karta, to merge sort bekaar hota.

Ab lalchane wala galat mod. Dono lists sorted hain, to kuch log sochte hain ki judi hui list bhi sorted hai, aur sort chhod dete hain:

```
print a, then print b
```

**Lekin ye galat jawab deta hai!** Example 1 me ye `−20 5 5 300 −7 5 1000` print karta hai. −7 300 ke baad aata hai. Har aadha sorted hai, par poora nahi. Ye sirf us kismat wale case me chalta hai jahan `a` ka har number `b` ke har number se bada na ho. Haath se likhe tests aksar aise hi dikhte hain, isiliye ye bug itne lambe samay tak bachta hai.

Ek doosra, aur dheema brute force bhi hai jo log tab likhte hain jab wo sorted order ko "use" karna chahte hain. `a` se shuru karo, aur `b` ka har number shuru se scan karke uski jagah par insert karo:

```
result = a
for x in b:
    k = 0
    while k < len(result) and result[k] <= x: k += 1
    insert x at index k
```

Ye sahi hai. Par har scan poore result par chal sakta hai, aur har insert tail ko khiskata hai. Har list me 4 · 10^4 numbers ke saath, aur har `b` har `a` se bada ho to, ye lagbhag m · (n + m) = 3 · 10^9 kadam hain. Python me ye 20 seconds se zyada chala. Limit 3 seconds hai.

> **Note:** Ek ek karke insert wala idea `b` ke har number ke liye apna scan 0 se dobara shuru karta hai. Par `b` ke numbers sorted hain, to har ek apne pichhle wale ke baad aata hai. Ungli ko kabhi peeche jaane ki zaroorat nahi. Ungli ko wahin rakhna jahan wo thi, bilkul yahi O((n + m)^2) ko O(n + m) me badalta hai.

### Optimal

Code me ungli wale tareeke ko **2-pointer merge** kehte hain. Ungliyan 2 indexes hain, `a` me `i` aur `b` me `j`.

**Kaunse containers?** Ek bhi number padhne se pehle hum dono sizes jaante hain. To har list theek utne size ka 1 block ho sakti hai. C++ me ye `vector<int> a(n), b(m)` hai, aur merged nateeja `reserve(n + m)` wala `vector<int>`. Java me sahi container seedha `int[]` hai: wo raw `int` values 1 block me rakhta hai, bina boxing ke. `ArrayList<Integer>` bhi chalegi, par har number heap par ek alag `Integer` object ban jaayega, 4 bytes ki jagah lagbhag 16 bytes plus ek 4-byte reference. Humein bas `a[i]` tak O(1) pahunch chahiye, aur seedha array use sabse saste me deta hai.

**C++:**

```cpp
int i = 0, j = 0;
while (i < n && j < m) {
    if (a[i] <= b[j]) merged.push_back(a[i++]);
    else merged.push_back(b[j++]);
}
while (i < n) merged.push_back(a[i++]);
while (j < m) merged.push_back(b[j++]);
```

**Java:**

```java
int i = 0, j = 0;
while (i < n && j < m) {
    if (a[i] <= b[j]) out.append(a[i++]).append(' ');
    else out.append(b[j++]).append(' ');
}
while (i < n) out.append(a[i++]).append(' ');
while (j < m) out.append(b[j++]).append(' ');
```

Pehla loop sirf tab tak chalta hai jab tak **dono** lists me numbers hain, isliye `a[i]` aur `b[j]` padhna hamesha safe hai. Jab wo rukta hai, kam se kam 1 list khatam ho chuki hai. Phir 2 tail loops jo bacha hai copy karte hain. Unme se zyada se zyada 1 hi kuch kaam karta hai, aur humein jaanne ki zaroorat nahi ki kaunsa.

Tie par `a[i] <= b[j]` `a` se leta hai. `<` ke saath wo `b` se leta. Seedhe numbers ke liye output dono tarah same hai. Ye tab maayne rakhta hai jab items apni value se zyada data rakhte hain: tie par pehli list se lena barabar items ko unke asli order me rakhta hai, jise **stable** merge kehte hain.

Chalo Example 2 chalate hain. i = 0, j = 0: 1 < 2, 1 lo, i = 1. 3 > 2, 2 lo, j = 1. 3 < 4, 3 lo. 5 > 4, 4 lo. 5 < 6, 5 lo, i = 3, aur `a` khatam. Tail loop 6 copy karta hai. Nateeja: `1 2 3 4 5 6`.

Ab Example 3, jahan `a` khaali hai. `n = 0`, to shart `i < n && j < m` turant false hai, aur main loop 0 baar chalta hai. Pehla tail loop bhi 0 baar chalta hai. Doosra tail loop `4 8 15` copy karta hai. Koi `a[0]` nahi padhta, to kuch crash nahi hota. Khaali list ko koi khaas code nahi chahiye tha.

**Kharcha kya hai?** Har loop ka har kadam 1 number likhta hai aur 1 index aage badhata hai. `n + m` numbers hain, to theek `n + m` kadam hain: O(n + m). Indexes kabhi peeche nahi jaate.

Teesra jaal loop likhne ke ek chhote tareeke me chhupa hai. Kuch log sab kuch 1 loop me karte hain:

```java
while (i < n || j < m) {
    if (a[i] <= b[j] || j == m) take a[i];   // reads b[j] before checking j == m
    else take b[j];
}
```

Idea sahi hai: jab `b` khatam ho, `a` se lo. Par checks ka order galat hai. `||` left se right chalta hai, to `a[i] <= b[j]` pehle chalta hai, tab bhi jab `j == m` ya `i == n` ho. Java me ye array ke end se 1 slot aage padhta hai aur `ArrayIndexOutOfBoundsException` phenkta hai. Python me ye `IndexError` deta hai. C++ me `a[n]` program ko rokta hi nahi: wo aage jo bhi memory hai padh leta hai, jo **undefined behaviour** hai. Tumhe galat number mil sakta hai, crash mil sakta hai, ya sabse bura, tumhari apni machine par sahi jawab.

Hal hai pehle index jaanchna: `if (j == m || (i < n && a[i] <= b[j]))`. Ab `||` `j == m` true hote hi ruk jaata hai, aur `&&` `i < n` false hote hi ruk jaata hai, isliye array kabhi uske end ke aage nahi padha jaata. C reference aise hi likha hai. Upar wala 3-loop version is sawaal se poori tarah bachta hai, isiliye hum use pasand karte hain.

> **Note:** Jab koi shart `a[i]` padhti hai, to `i` ka check uske left me rakho. `&&` aur `||` C++, Java, JavaScript aur Python sab me left se right jaldi ruk jaate hain, aur wahi jaldi rukna `i < n && a[i] > 0` ko safe banata hai.

**Library version.** C++ me ye poora loop 1 call hai. `std::merge(a.begin(), a.end(), b.begin(), b.end(), back_inserter(merged))` 2 sorted ranges leta hai, iterators ke jodon ke roop me, aur merged nateeja ek output iterator ke zariye likhta hai. Ye wahi 2-pointer idea use karta hai, tie par pehli range se leta hai, aur O(n + m) hai. Java me arrays ke liye merge nahi hai, to wahan loop hum khud likhte hain. Ise ek baar haath se likhna phir bhi faayde ka hai: wahi 2-index walk tumhe un samasyaon me chahiye hogi jo library nahi sambhalti.

## Code likho

Code likhne se pehle ye points jaancho:

- Kya dono lists poori padhi jaati hain, tab bhi jab `n` ya `m` 0 ho?
- Kya main loop sirf **`i < n && j < m`** tak chalta hai?
- Kya comparison `a[i] <= b[j]` hai, taaki har number theek ek baar liya jaaye?
- Kya 2 tail loops hain, har list ke liye 1?
- Kya nateeja 1 string me bana aur ek baar print hua, newline se pehle space ke bina?

[[code-tabs]]

C++ aur Java ka code line by line milta hai: 2 indexes, jab tak dono lists me numbers hon tab tak 1 loop, 2 tail loops. Dono input haath se padhte hain, kyunki 8 · 10^4 tak numbers padhe jaate hain: C++ 1 `fread` se, Java `Scanner` ki jagah byte reader se. C reference single-loop roop use karta hai, checks safe order me rakh kar, `j == m || (i < n && a[i] <= b[j])`. JavaScript aur Python 3-loop roop use karte hain. Saari values JavaScript `Number` me aaram se aati hain.

## Jaancho aur seekho

Chalo Python reference ko a = `−5 0 7` aur b = `−2 0 3 9` par chalate hain. 2 indexes dekho, aur dekho har number kis list se aata hai.

[[visual:ledger-merge-dry-run]]

−5 < −2, to −5 `a` se aata hai. Phir −2 < 0 aur wo `b` se aata hai. Ab a[1] = 0 aur b[1] = 0 barabar hain, aur `<=` pehle `a` wali copy leta hai. Phir 0 ki `b` wali copy, kyunki 0 < 7. Phir `b` se 3, kyunki 3 < 7. Phir `a` se 7, kyunki 7 < 9. Ab `a` khatam hai, aur tail loop 9 copy karta hai. Khaata `−5 −2 0 0 3 7 9` hai.

**Time complexity:** O(n + m). Har number zyada se zyada ek baar compare hota hai aur ek baar likha jaata hai. Sabse bade test ke liye ye 8 · 10^4 kadam hain.

**Space complexity:** 2 lists aur output ke liye O(n + m).

Chalo pehle sample par kadam bhi gin lete hain, ye dekhne ke liye ki kharcha sach me `n + m` hai. Main loop 6 baar chalta hai: −20, −7, 5, 5, 5 aur 300. Chhathe kadam ke baad `a` khatam hai, i = 4 ke saath, aur j = 2. `b` ka tail loop 1 baar chalta hai, 1000 ke liye. 7 numbers ke liye 7 kadam.

Dilchasp observations:

- **Sorted input bhi jaankari hai.** Brute force dobara sort karta hai aur har number par bekaar me log (n + m) chukata hai. Merge order ka use karta hai aur har number par O(1) chukata hai.
- **Indexes sirf aage jaate hain.** Ye har 2-pointer tareeke ki pehchaan hai, aur yahi uske linear hone ki wajah hai.
- **Khaali hona aam case hai.** `n = 0` ke saath main loop 0 baar chalta hai aur `b` ka tail loop saara kaam karta hai. Koi khaas code nahi chahiye.

Humne kaise test kiya:

- Brute force, jo jodkar sort karta hai, ne har chhota test jaancha.
- Edge tests jahan poora `a` pehle aata hai, jahan poora `b` pehle aata hai, jahan wo baari baari aate hain, aur jahan har number barabar hai.
- Kisi bhi taraf 1 khaali list wale tests, aur 1 number wali list ke saath.
- Har list me 4 · 10^4 numbers wale bade tests, jisme 1 aisa hai jahan har `b` har `a` se bada hai. Wo ek ek karke insert wale hal ko pakadta hai.

Aam galtiyan:

- Bina merge kiye `a` aur phir `b` print karna.
- List khatam hone ke baad `a[i]` ya `b[j]` padhna.
- Tail loops bhool jaana, jisse 1 list ka end kho jaata hai.
- 1 jagah `<` aur doosri jagah `<=` use karna, jisse tie 2 baar ya 0 baar liya jaata hai.

Is chapter ki related samasyayein: `insert-at-positions` (jahan vector me ek ek karke insert karna sahi tool hai, yahan ke ulat) aur `sort-pairs-by-second` (jahan humein poora sort chahiye, kyunki input us key se sorted nahi jo humein chahiye).

Interview follow-ups:

- **Agar repeats sirf ek baar print hone chahiye?** Pehle jaisa merge karo, par number likhne se pehle use aakhri likhe number se compare karo aur barabar ho to chhod do. Ye 2 lists ka union deta hai, phir bhi O(n + m) me.
- **Agar humein sirf wo numbers chahiye jo dono lists me hain?** Wahi 2 indexes use karo. Agar a[i] < b[j], to `i` badhao. Agar a[i] > b[j], to `j` badhao. Agar barabar hain, number likho aur dono badhao. Ye intersection hai, wo bhi O(n + m).
- **Agar `a` ke end me `m` khaali slots hon aur merge `a` ke andar hi karna ho?** `a` ko peeche se bharo. Sabse bade bache numbers, a[i] aur b[j], compare karo, aur bada wala aakhri khaali slot par likho. Peeche ki taraf jaana `a` ka koi aisa number kabhi overwrite nahi karta jo abhi use nahi hua.
- **Agar 2 lists arrays nahi, linked lists hon?** Wahi 2-pointer walk 2 indexes ki jagah 2 node pointers se chalta hai. Aur behtar, humein nayi memory nahi chahiye: hum maujooda nodes ko sorted order me dobara jod sakte hain, to merge O(1) extra space leta hai. Ye un gine chune kaamon me se ek hai jahan linked list sach me aaraamdeh choice hai.
- **Agar 10 sorted lists hon?** Unhe har baar 2 lists lekar merge karna chalta hai par kaam dohraata hai. Behtar tareeka 10 fronts ko aise structure me rakhta hai jo sabse chhota jaldi de, yani heap, jo aage ke chapter me aata hai.

**Revision card:** 2 sorted arrays (vector ya int[]), 2 indexes; jab tak dono me numbers hon `<=` se chhota front lo; phir dono tails copy karo; O(n + m). Kabhi end ke aage mat padho, aur kabhi bina merge `a` phir `b` print mat karo.

**Jab input pehle se sorted ho, to dobara sort karne ki jagah us order ka use karo. Sirf aage badhne wale 2 indexes lists ko 1 pass me merge kar dete hain.**
