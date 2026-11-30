## Samasya

**List se `d` se divisible har number hatao, baaki ka order rakhte hue. Kitne hate aur list print karo. Phir jo even numbers bache unhe usi jagah double karo, aur list phir print karo.**

```
Input:
8 3
4 9 6 7 12 10 5 2

Output:
3
4 7 10 5 2
8 7 20 5 4
```

Numbers 9, 6 aur 12 3 se divisible hain, to 3 cards jaate hain. Baaki apne purane order me paas aa jaate hain: 4 7 10 5 2. Round 2 me even numbers 4, 10 aur 2 ban jaate hain 8, 20 aur 4, har ek apni jagah par. Odd numbers 7 aur 5 waise hi rehte hain.

## Samasya samjho

Turant code par mat koodo. List se kuch items hatana 3 line ka kaam lagta hai. Par usi list ko **chalte chalte** items hatana C++ aur Java me bugs ka sabse aam source hai. To chalo dheere padhte hain.

Statement ko tod kar dekho:

- **Round 1 items hatata hai.** `d` se divisible har card jaata hai. Baaki apna order rakhte hain aur khaali jagah bharte hain.
- **Round 1 ginta bhi hai.** Line 1 hate hue cards ki ginti hai.
- **Round 2 items usi jagah badalta hai.** Even card uski double value se badalta hai, usi position par. Kuch joda ya hataya nahi jaata.
- **List khaali ho sakti hai.** Tab line 2 aur 3 `EMPTY` kehti hain.

Hal pata nahi, par dhaancha pata hai:

```
read the list -> remove every multiple of d, count them -> print
              -> double every even item where it stands -> print
```

> **Note:** Interview me jab "chalte chalte hatao" suno, to 3 khatre bol kar batao: item chhoot jaana, iterator toot jaana, aur loop ka O(n^2) ban jaana. Phir samjhao ki tumhara code har ek se kaise bachta hai.

### Input ke sawaal

- Kitne numbers? **1 se 10^5 tak.**
- `d` kitna bada? **1 se 10^6 tak.** `d = 1` par har number divisible hai, to sab jaata hai. Jab `d` har number se bada ho, kuch nahi jaata.
- Ek number kitna bada? **1 se 10^6 tak.** Double ke baad zyada se zyada 2 · 10^6, jo `int` me aaram se aata hai.
- Kya numbers dohra sakte hain? **Haan.** Barabar numbers alag cards hain. Har ek apne aap check hota hai.

### Output ke sawaal

- Kitni lines? **Hamesha 3.** Line 1 print hoti hai, 0 ho tab bhi.
- Agar list khaali ho to? **Line 2 aur 3 par `EMPTY` print karo.**
- Output kitna? **10^5 numbers ki zyada se zyada 2 lines.** Hum use ek string me banakar ek baar print karte hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se chalate hain.

**Example 1:** `d = 3`, cards `4 9 6 7 12 10 5 2` → 3 hate, phir `4 7 10 5 2`, phir `8 7 20 5 4`.

**Kyun ye example?** Isme 2 hatne wale cards paas paas hain, 9 aur 6. Yahi jodi wo jagah hai jahan hatane ka sabse aam bug dikhta hai, jaisa hum dekhenge. Isme round 2 ke liye even aur odd cards bhi hain.

**Example 2:** `d = 5`, cards `10 15 3 20 25` → 4 hate, phir `3`, phir `3`.

**Kyun ye example?** Zyada tar list chali jaati hai, aur hatne wale cards jodon me aate hain. Sirf 1 odd card bachta hai, to round 2 kuch nahi badalta. Ye jaanchta hai ki line 3 line 2 ke barabar ho sakti hai.

**Example 3:** `d = 1`, cards `7 2 9 4` → 4 hate, phir `EMPTY`, phir `EMPTY`.

**Kyun ye example?** Har card jaata hai. Round 1 ke baad list khaali hai, to `EMPTY` 2 baar print karna hai. Ye ye bhi jaanchta hai ki round 2 khaali list par crash na ho.

Round 1 me haath se humne kya kiya? Hum left se right chale. Har card ya to rakha gaya ya phenka gaya. Rakha hua card khaali jagah bharne ke liye left khiska. Kitna khiska? Theek utna jitne cards usse pehle phenke gaye. Example 1 me 10 se pehle 3 hate hue cards the (9, 6 aur 12), to wo position 6 se position 3 par aaya.

Observations:

- Rakhe hue cards **kabhi apna order nahi badalte**. Wo sirf left khiskte hain.
- Rakhe hue card ki nayi position hai "usse pehle kitne cards rakhe gaye". To ek akela counter bata sakta hai ki agla rakha card kahan jaayega.
- Round 2 kuch nahi khiskata. Use bas **asli items tak pahunchna** hai aur unhe badalna hai.

### Brute force

Seedha tareeka wahi karta hai jo kahani kehti hai: list par chalo, aur jab card divisible ho to use wahin erase kar do.

```
i = 0
while i < size of list:
    if list[i] is divisible by d:
        erase list[i]          # the rest of the list slides 1 place left
        removed += 1
        # do NOT move i: a new item has just slid into position i
    else:
        i += 1
```

Ye sahi hai, aur isme likha comment hi zaroori hissa hai. Jab `list[i]` erase hota hai, baad ka har item 1 jagah left khisakta hai. To jo item `i + 1` par tha wo ab `i` par hai, aur hume position `i` dobara check karni hai.

Ye kitna tez hai? `vector` ya `ArrayList` ke beech me erase uske baad ka har item khiskata hai. Ye har erase par O(n) hai. Agar hatne wale cards pehle aate hain, to pehla erase lagbhag n items khiskata hai, agla lagbhag n − 1, aur aise hi: kul milakar lagbhag n^2 / 2 moves. n = 10^5 par ye 5 · 10^9 moves hain. Memory khiskana hardware ka bahut tez kaam hai, to C++ ise lagbhag ek second me nipta sakta hai, par code ka aakaar galat hai, aur har 10 guna zyada cards par ye 100 guna dheema ho jaata hai.

Python me keemat aur saaf dikhti hai. Python ka ek natural draft hai `for x in list(a): if x % d == 0: a.remove(x)`. Par `a.remove(x)` pehle list ke aage se `x` ko **dhoondhta** hai. 50000 rakhe cards 50000 hatne walon ke aage hon, to har search 50000 rakhe cards ke paar chalti hai: lagbhag 2.5 · 10^9 steps. Iska time khatam ho jaata hai.

> **Note:** `vector` ya `ArrayList` par "1 item erase karo" O(n) hai, kyunki uske baad ka sab khiskana padta hai. Usi list ke loop ke andar aisa karna O(n^2) hai. Sirf sire saste hain: `pop_back` aur `remove(size - 1)` O(1) hain.

### Optimal

Observations ek behtar plan dete hain. 2 positions rakho:

- ek **read** position `i`, jo har card par ek baar jaati hai, aur
- ek **write** position `w`, wo jagah jahan agla rakha card jaayega.

Har card ke liye: agar wo `d` se divisible nahi hai, use position `w` par copy karo aur `w` aage badhao. Agar divisible hai, kuch mat karo. Aakhir me pehli `w` jagahon me theek rakhe hue cards hain, order me. List ko size `w` tak kaat do. Hate hue cards `n − w` hain. Har card ek baar dekha jaata hai aur zyada se zyada ek baar copy hota hai, to poora round O(n) hai.

Ye raha Example 1, `d = 3` ke saath:

| i | card | divisible? | kaam | baad me w |
|---|---|---|---|---|
| 0 | 4 | nahi | 0 par likho | 1 |
| 1 | 9 | haan | chhodo | 1 |
| 2 | 6 | haan | chhodo | 1 |
| 3 | 7 | nahi | 1 par likho | 2 |
| 4 | 12 | haan | chhodo | 2 |
| 5 | 10 | nahi | 2 par likho | 3 |
| 6 | 5 | nahi | 3 par likho | 4 |
| 7 | 2 | nahi | 4 par likho | 5 |

To `w = 5`, list hai `4 7 10 5 2`, aur 8 − 5 = 3 cards hate.

**Sahi hai, iska saboot.** Har kadam se pehle, pehli `w` jagahon me `a[0..i−1]` ke rakhe hue cards hain, purane order me. Rakha card jagah `w` par likha jaata hai, theek unke baad, jo baat ko sach rakhta hai. Hata card kuch nahi badalta. Aur hamesha `w ≤ i`, to hum kabhi aisa card overwrite nahi karte jo abhi padha nahi. Jab `i` `n` tak pahunchta hai, pehli `w` jagahen theek rakhe hue cards hain.

Ye loop tumhe khud likhna nahi padta. Dono main languages me ye pehle se bana hai.

- **C++: erase-remove idiom.** `remove_if(v.begin(), v.end(), pred)` upar wala read/write loop chalata hai. Ye vector ko **chhota nahi** karta. Ye rakhe hue hisse ke end ka iterator lauta deta hai, aur uske baad ke items bacha hua kachra hain. Phir `v.erase(that, v.end())` poonchh ko 1 kadam me kaat deta hai. Saath me: `v.erase(remove_if(v.begin(), v.end(), [d](int x) { return x % d == 0; }), v.end());`. Chhota sa `[d](int x) { ... }` ek lambda hai: ek nanha function jo kehta hai "ye item hatayein?".
- **Java: `removeIf`.** `list.removeIf(x -> x % d == 0);` `ArrayList` ke liye yahi kaam O(n) me karta hai. Pehle ye mark karta hai ki kaunse items girane hain, phir rakhe hue ek baar aage khiskata hai. Kuch hata ho to ye `true` lautata hai; ginti hum `n − list.size()` se lete hain.

`remove_if` khud vector ko chhota kyun nahi karta? Kyunki use sirf 2 iterators milte hain, vector nahi. Iterator items padh aur likh sakta hai, par jis container me wo point karta hai uska size nahi badal sakta. To algorithm khiskane ka kaam karta hai, aur container ka apna `erase` kaatne ka. C++ library me ye bantwara aam hai: algorithms items ki ranges par kaam karte hain, aur sirf container apna size badal sakta hai.

Ab lalchaane wala galat mod. Bahut log round 1 saade index loop aur `erase` se likhte hain:

```cpp
for (size_t i = 0; i < v.size(); i++) {
    if (v[i] % d == 0) v.erase(v.begin() + i);
}
```

Ye theek dikhta hai, aur kai lists par chal bhi jaata hai. **Lekin ye galat jawab deta hai!** Example 1 dekho. `i = 1` par card 9 erase hota hai. Ab 6 position 1 par khisak aata hai. Phir loop `i++` karta hai, to agla check position 2 hai, jo ab 7 hai. 6 kabhi check nahi hota, aur list me reh jaata hai. Output ban jaata hai `4 6 7 10 5 2`, aur ginti 3 ki jagah 2 kehti hai. Ye bug tab aata hai jab 2 hatne wale cards paas paas khade hon.

Java ka apna jaal hai. For-each loop list par chalne ka sabse surakshit tareeka lagta hai:

```java
for (Integer x : list) {
    if (x % d == 0) list.remove(x);   // removes while the for-each is walking
}
```

`ArrayList` par for-each ek chupa hua `Iterator` use karta hai. List ek counter rakhti hai ki wo kitni baar badli, aur iterator wo counter yaad rakhta hai. Jab `list.remove(x)` iterator ki peeth peeche list badalta hai, loop ka agla kadam alag counter dekhta hai aur `ConcurrentModificationException` throw karta hai. Program runtime error ke saath ruk jaata hai. Ek ajeeb case hai: agar hata card aakhri se pehle wala ho, to loop bina error ke jaldi khatam ho jaata hai, jo kuch chhote tests me bug ko chhupa deta hai.

Java me haath se likhe walk ke dauraan hatane ka surakshit tareeka iterator ka apna `remove` hai:

```java
Iterator<Integer> it = list.iterator();
while (it.hasNext()) {
    if (it.next() % d == 0) it.remove();
}
```

Ye sahi hai, kyunki iterator apne badlaav ke baare me jaanta hai. C++ me yahi cheez `it = v.erase(it);` hai, jo agle item ki position lautata hai, aur `it` tabhi aage badhao jab rakho. Par `vector` ya `ArrayList` par ye dono bhi har removal par baaki list khiskate hain. Ye sahi-pan theek karte hain, speed nahi. `remove_if` aur `removeIf` dono theek karte hain.

> **Note:** `std::list` ya Java `LinkedList` par iterator se erase sach me O(1) hai, kyunki kuch khiskana nahi padta. Ye un gine chune kaamon me se ek hai jahan linked list behtar container hai.

**Round 2: asli items tak pahuncho.** Double karna aasaan lagta hai, par har language me ek jaal hai.

- C++ me `for (int x : v)` `x` ko har item ki **copy** deta hai. `x *= 2` copy badalta hai, aur vector waisa hi rehta hai. Line 3 line 2 ko dohrayegi. `for (int& x : v)` likho: `&` `x` ko vector ke andar wale item ka reference banata hai, to `x *= 2` vector badalta hai.
- Java me `for (int x : list)` ya `for (Integer x : list)` bhi copy deta hai. Aur `Integer` badla hi nahi ja sakta: `x *= 2` ek naya `Integer` banata hai aur use sirf loop variable me rakhta hai. To index se chalo: `list.set(i, x * 2)` nayi value list me rakhta hai.

**Python, JavaScript aur C ka kya?** Python me saaf tareeka hai `a[:] = [x for x in a if x % d != 0]`: rakhe items 1 pass me banao, phir unhe usi list me wapas rakho. JavaScript me `a.filter(...)` hai, wo bhi 1 pass. Loop ke andar `del a[i]` ya `splice(i, 1)` se bacho, `erase` wali wajah se hi. C me library ki madad nahi, to C reference read/write loop haath se likhta hai, bilkul upar ki table jaisa.

## Code likho

Plan saaf ho to code chhota hai. Pehle sanity checks:

- Kya round 1 **1 pass** me hatata hai: C++ me `erase(remove_if(...), end())`, Java me `removeIf`?
- Kya list par for-each ke **andar** us list se kabhi kuch nahi hataya jaata?
- Kya ginti `n − round 1 ke baad ka size` hai?
- Kya round 2 C++ me **reference se** (`int&`) loop karta hai aur Java me **`set(i, ...)`** use karta hai?
- Kya khaali list dono lines par **`EMPTY`** print hoti hai?
- Kya input tez padha ja raha hai aur output ek string me banakar ek baar print ho raha hai?

[[code-tabs]]

C++ aur Java code ke wahi 3 hisse hain: 1 pass me hatao, print karo, usi jagah double karo, print karo. C++ me lambda `[d](int x) { return x % d == 0; }` `d` ko apne andar copy karta hai, taaki use kar sake. Java me lambda `x -> x % d == 0` `d` use kar sakta hai kyunki padhne ke baad `d` kabhi badla nahi jaata.

> **Note:** C++20 se ek chhota roop hai: `std::erase_if(v, pred)` poora erase-remove 1 call me karta hai aur hate hue items ki ginti lautata hai. Purane compilers wale judges me ye na ho, isliye reference classic 2 kadam wala roop use karta hai.

## Jaancho aur seekho

Chalo code ko cards `3 8 6 12 5 10` aur `d = 4` par chalate hain. Hum round 1 ke baad list, print hui lines, aur har doubling dekhte hain.

[[visual:erase-dry-run]]

Round 1 8 aur 12 ko 1 pass me hatata hai, to list `3 6 5 10` hai aur line 1 2 hai. Round 2 6 aur 10 ko unki jagah double karta hai. Aakhri line `3 12 5 20` hai.

**Time complexity:** O(n). Round 1 har card ek baar padhta hai aur har rakha card ek baar copy karta hai. Round 2 har rakhe card par ek baar jaata hai. Ek ek karke erase se milao: worst case me O(n^2).

**Space complexity:** C++ aur Java me O(1) extra, kyunki dono rounds usi list ke andar kaam karte hain. Output string O(n) hai.

Dilchasp observations:

- **Bahut items ek saath hatana 1 item bahut baar hatane se sasta hai.** Write position wala 1 pass n alag erases ko harata hai.
- **"Chalte chalte erase" ka khatra chalne me hai, erase me nahi.** Erase ke baad walk ki positions aur iterators purane ho jaate hain.
- **Loop variable copy hai jab tak tum reference na maango.** C++ me `int&`; Java me index aur `set`.

Humne kaise test kiya:

- Brute force, jo ek ek card sahi tareeke se erase karta hai, ne har chhota test jaancha.
- Paas paas hatne wale cards wale tests `erase` ke baad `i++` wala bug pakadte hain.
- Aakhir me removal, aur aakhri se pehle wali jagah par removal wale tests dono tareeke cover karte hain jinse Java for-each badlaav par react karta hai.
- `d = 1` list khaali karta hai, aur har card se bada `d` kuch nahi hatata.
- 2 bade tests 50000 rakhe cards ko 50000 hatne walon ke aage rakhte hain, jisse har "har removal ke liye aage se dhoondho" wale hal ka time khatam ho jaata hai.

Aam galtiyan:

- `erase(begin() + i)` ke baad `i++`.
- `for (Integer x : list)` ke andar `list.remove(x)`.
- Round 2 me `&` ke bina `for (int x : v)`.
- Bhoolna ki akela `remove_if` vector chhota nahi karta: `erase` ke bina bacha kachra bhi print hota hai.
- Khaali list ke liye `EMPTY` ki jagah kuch na print karna.

Is chapter ki related problems: `drop-the-negatives` (alag rule ke saath wahi 1 pass removal) aur `collapse-adjacent-repeats` (aisa removal jisme rule pichhle rakhe item ko dekhta hai).

Interview follow-ups:

- **Agar rakhe cards ka order maayne na rakhe to?** Tab O(1) me erase karo: aakhri item ko khaali jagah me copy karo aur `pop_back()`. Har removal O(1) hai, par order kho jaata hai.
- **Agar hate hue cards bhi order me chahiye to?** C++ me `stable_partition` lo, jo rakhe cards pehle aur hate cards unke baad rakhta hai, dono apne purane order me. Java me 1 walk me 2 lists banao.
- **Agar list `std::list` ho aur uske items ke iterators kahin aur rakhe hon to?** `std::list` se erase baaki har iterator ko valid rakhta hai. `vector` ke saath erase, erase ki jagah ke baad ke har iterator ko invalid kar deta hai.
- **Agar round 2 ko double karne ki jagah har even card ke baad naya card jodna ho to?** Beech me insert phir se har insert par O(n) hai. 1 pass me nayi list banao aur use badal do.

**Revision card:** 1 pass me `erase(remove_if(...), end())` ya `removeIf` se hatao, ginti `n − size`, `int&` ya `set(i, ...)` se usi jagah badlo, for-each ke andar kabhi `remove` nahi, `erase(i)` ke baad kabhi `i++` nahi.

**Chalte chalte erase mat karo. Ek baar chalo, jo rehta hai use rakho, baaki 1 kadam me kaat do, aur items sirf asli reference se badlo.**
