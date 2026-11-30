## Samasya

**`q` dukaan ke naam diye hain; har naam ke liye us pehle letter ki position print karo jo naam me theek ek baar aata hai, ya −1 agar aisa koi letter nahi.**

```
Input:
4
kolkata
pune
abab
racecar

Output:
2
1
-1
4
```

"kolkata" me letter k 2 baar aata hai aur a 2 baar, par o, l aur t ek-ek baar. Inme pehla o hai, position 2 par. "pune" me har letter unique hai, to jawab 1st letter hai, position 1. "abab" me har letter 2 baar aata hai, to jawab −1 hai. "racecar" me sirf e unique hai, position 4 par.

## Samasya samjho

Turant code par mat koodo. Kaam seedha lagta hai, par isme 1 idea chhupa hai jo sab kuch tay karta hai. Chalo dheere padhte hain.

Statement ko tod kar dekho:

- **"Theek ek baar" poore naam ki baat hai.** Letter tabhi unique hai jab wo poore naam me, 1st letter se aakhri tak, 1 baar aaye. Naam ka ek hissa dekhna kaafi nahi.
- **"Pehla" position ki baat hai.** Saare unique letters me se hume wo chahiye jo naam me sabse pehle aata hai. Alphabet ka sabse chhota letter nahi.
- **Positions 1 se shuru hoti hain.** 1st letter position 1 hai, 0 nahi. Code me, jahan indexes 0 se shuru hote hain, ye galti aasaani se hoti hai.
- **Ho sakta hai koi unique letter na ho.** Tab hum −1 print karte hain.
- **Naam sirf 26 chhote letters a se z use karte hain.** Ye keys ka bahut chhota set hai.

Hal pata nahi, par dhaancha pata hai:

```
read a name -> learn something about the whole name -> walk it again and pick the answer
```

> **Note:** Har condition se poochho: "Kya main ise padhte padhte check kar sakta hoon, ya sirf end me?" Yahan "ye letter theek ek baar aata hai" naam ke bilkul aakhri letter par badal sakta hai. To poora naam dekhe bina faisla khatam nahi kar sakte.

### Input ke sawaal

- Kitne naam? **1 se 10^4 tak.**
- Naam kitna lamba? **Kam se kam 1 letter.** Saare naam milakar zyada se zyada 5 · 10^5 letters. To 1 naam 5 · 10^5 letters lamba ho sakta hai.
- Kaunse characters? **Sirf a se z.** Naam ke andar space nahi, to har naam apni line par 1 word hai.

### Output ke sawaal

- Kitni lines? **`q`**, har naam ki 1, diye gaye order me.
- Line par kya hai? **1 se naam ki lambai tak ki position, ya −1.**

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch naam haath se hal karte hain.

**Example 1:** `kolkata` → `2`.

**Kyun ye example?** 1st letter, k, shuru me unique lagta hai. Wo sirf position 4 par repeat hota dikhta hai. Is beech o aur l, jinke paar hum aa chuke, abhi bhi unique hain. Jo program paar kiye letters bhool jaaye, wo o ko miss karega. Aisa hi ek program hum jaldi dekhenge.

**Example 2:** `bbbbbbbbbbz` → `11`, aur `zzzzzzzzzz` → `−1`.

**Kyun ye example?** 1st naam me akela unique letter bilkul aakhri hai, position 11 par. Jo tareeka har position ke liye naam ek baar ghoomta hai, wo yahan sabse zyada kaam karta hai. 2nd naam me koi unique letter hai hi nahi, to jawab −1 hai. Ye ye bhi dikhata hai ki same letter 1 naam me unique aur agle me repeat ho sakta hai, to har naam ke liye counts naye se shuru hone chahiye.

**Example 3:** `banana` → `1`, `madam` → `3`, `aa` → `−1`.

**Kyun ye example?** "banana" me 1st letter, b, unique hai, to jawab position 1 hai. Jo program 0-based index print kare, wo yahan 0 print karta hai. "madam" me unique letter d theek beech me hai, un 2 letters ke baad jo end me repeat hote hain. Aur "aa" ek chhota naam hai jiska koi jawab nahi.

"kolkata" ke liye humne haath se kya kiya? Pehle humne poore naam me har letter **gina**: k → 2, o → 1, l → 1, a → 2, t → 1. Uske baad hi humne naam ko left se ghooma aur count 1 wale 1st letter par ruk gaye. Wo o tha, position 2 par.

Observations:

- Letter ka count naam ke aakhri letter ke baad hi final hota hai.
- To 2 passes lagte hain: pass 1 har letter ginta hai; pass 2 left se ghoomta hai aur count 1 wale 1st letter par rukta hai.
- Pass 2 ko "ye letter kitni baar aata hai?" ka tez jawab chahiye. Ye frequency map me ek lookup hai.
- Sirf 26 possible letters ke saath, map 26 counts ka array ho sakta hai.

Pass 2 sahi jawab kyun deta hai? Pass 1 ke baad `cnt[c]` batata hai ki letter `c` poore naam me kitni baar aata hai. Position `i` par unique letter theek tab hai jab `cnt[s[i]] == 1`. Pass 2 positions 1, 2, 3 aur aage order me check karta hai, aur check pass karne wali pehli position par ruk jaata hai. To usse pehle ki koi position unique nahi ho sakti, aur jis par rukta hai wo unique hai. Agar koi position pass na kare, to koi unique letter nahi, aur hum −1 print karte hain.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par poora bharosa ho. Har position ke liye haath se gino ki uska letter poore naam me kitni baar aata hai. Jis pehli position ka letter theek ek baar gina jaaye, wahan ruk jao.

```
for each name s:
    answer = -1
    for i = 1 to len(s):
        times = number of j with s[j] == s[i]
        if times == 1:
            answer = i
            stop
    print answer
```

Ye saaf sahi hai; ye definition hi code ki shakal me hai. Chalo "bbbbbbbbbbz" par iska kaam gino. Position 1 b hai: saare 11 letters ghoomo, count 10. Position 2 phir b: phir saare 11 letters ghoomo, count 10. b ki 10 copies me se har ek ke liye yahi hota hai, aur sirf position 11 count 1 deti hai. Yaani 11 letters ke naam ke liye 11 letters ki 11 walks, lagbhag 121 steps. Ye tareeka pehle gina hua kabhi yaad nahi rakhta. Par har count poora naam dobara ghoomta hai. Lambai L ke naam ke liye, jiska akela unique letter aakhri ho, ye L steps ke L counts karta hai: L^2 steps. L = 5 · 10^5 par ye 2.5 · 10^11 steps hain. Tez library count, jaise Python ka `s.count(ch)`, bhi har baar naam ghoomta hai, to kul milakar utna hi dheema hai. Brute force ko hum chhote tests ke liye rakhte hain, jahan tez hal ko jaanchne ke liye us par bharosa karte hain.

Ab ek lalchane wala idea: kya ye **1 pass** me ho sakta hai? Ab tak ke counts rakho, aur ek "candidate" rakho: ab tak dekha pehla letter jo abhi repeat nahi hua. Jab candidate ka letter dobara aaye, use chhod do aur agle naye letter ka intezaar karo. "kolkata" par try karte hain.

- k (position 1): naya hai, to candidate k hai.
- o, l: naye hain, par candidate pehle se hai, to kuch nahi badalta.
- k (position 4): candidate ka letter phir se. Use chhodo. Candidate khaali hai.
- a (position 5): naya hai, to candidate a hai.
- t (position 6): naya hai, candidate a hi rehta hai.
- a (position 7): candidate ka letter phir se. Use chhodo.

Naam bina candidate ke khatam hota hai, to ye −1 print karta hai. **Lekin ye galat jawab deta hai!** Sahi jawab 2 hai, kyunki o unique hai. Dikkat ye hai ki jab k chhoota, to tareeka sirf **naye** letters ka intezaar karta raha. Wo bhool gaya ki o aur l, jinke paar wo aa chuka tha, abhi bhi unique the. Sirf counter aur 1 candidate wala single pass peeche nahi ja sakta. (Queue ke saath ek sahi 1-pass tareeka hai; wo follow-ups me dikhate hain.)

### Optimal

Har naam par 2 passes, har letter ke count ke saath.

```
for each name s:
    cnt = 26 zeros          # or an empty hash map
    for ch in s:
        cnt[ch] += 1        # pass 1: count
    answer = -1
    for i = 0 to len(s) - 1:
        if cnt[s[i]] == 1:  # pass 2: first letter with count 1
            answer = i + 1  # positions start at 1
            stop
    print answer
```

Har pass naam par 1 walk hai, to lambai L ke naam me lagbhag 2L steps lagte hain. Saare naam milakar ye zyada se zyada lagbhag 10^6 steps hain. Bahut tez.

**26 ka array hash map kyun hai.** Hash map hash function se key ko bucket number me badalta hai, aur value us bucket me rakhta hai. Chhote letters ke liye perfect hash hai `ch − 'a'`: a → 0, b → 1, z → 25 tak. Koi 2 letters ek bucket share nahi karte, to collisions nahi hote, aur har lookup 1 array read hai. Isiliye C++, Java aur C references `int cnt[26]` use karte hain. Python aur JavaScript references asli map (`dict` aur `Map`) use karte hain, aur wo bhi utne hi sahi hain.

Ab har language me map wala version dekhte hain, kyunki agle problems me keys letters nahi hongi.

**C++: `unordered_map<char, int>`.** Ginna hai `cnt[ch]++`. `[]` se likhna theek hai: missing key 0 se shuru hoti hai aur 1 ban jaati hai. Pass 2 me hum sirf padhna chahte hain, to `find` use karte hain:

```cpp
auto it = cnt.find(s[i]);
if (it != cnt.end() && it->second == 1) { /* found */ }
```

Is problem me pass 1 ke baad `s` ka har letter pehle se map me hai, to `cnt[s[i]]` kuch naya insert nahi karega. Par aadat se read ko safe banao. Agle problems me tum aisi keys dhoondhoge jo missing ho sakti hain, aur tab `cnt[key]` chupchaap key ko value 0 ke saath insert kar deta hai.

> **Note:** C++ me missing key par `m[key]` use insert kar deta hai. Isse `m.size()` badalta hai aur map par baad ke loops badal sakte hain. Read ke liye `m.find(key)` (iterator deta hai, ya `end()`), `m.count(key)` (0 ya 1 deta hai), ya `m.at(key)` (missing ho to throw karta hai) use karo.

**Java: `HashMap<Character, Integer>`.** Ginna hai `cnt.merge(ch, 1, Integer::sum)`. Padhna hai `cnt.get(ch)`, ya `cnt.getOrDefault(ch, 0)` jab key missing ho sakti ho. Count ko `cnt.get(ch) == 1` se compare karo: yahan Java `Integer` ko `int` me unbox karta hai kyunki doosri taraf number 1 hai, to compare value se hota hai.

> **Note:** Java me 2 boxed counts ko kabhi `==` se compare mat karo, jaise `cnt.get(a) == cnt.get(b)`. Ye 2 object references compare karta hai. Chhoti values ke liye ye sanyog se chal jaata hai (Java −128 se 127 tak ke `Integer` objects cache karta hai) aur bade counts ke liye chupchaap fail hota hai. `.equals` use karo, ya pehle `int` me unbox karo.

**Python:** `cnt = {}` aur `cnt[ch] = cnt.get(ch, 0) + 1`, ya seedha `collections.Counter(s)`. **JavaScript:** ek `Map`, missing key ke liye `cnt.get(ch) || 0`.

**Har naam ke liye naye se shuru karo.** "kolkata" ke counts "pune" me nahi aane chahiye. References naamon wale loop ke andar naya array ya map banate hain. Agar 1 hash map dobara use karo, to har naam se pehle `cnt.clear()` call karo; ise bhoolna ek classic bug hai jo 1st naam pass karta hai aur baaki fail.

**Position.** Pass 2 0-based index `i` ke saath kaam karta hai, par jawab position `i + 1` hai. `i` print karna doosra lalchane wala galat mod hai: "pune" par ye 0 print karta hai, aur "kolkata" par 1, jo k ki taraf ishara karta hai, ek letter jo repeat hota hai. Sirf −1 wali lines sahi rehti.

Plan ko "madam" par jaanchte hain. Pass 1: m → 2, a → 2, d → 1. Pass 2: m ka count 2, chhodo. a ka count 2, chhodo. d ka count 1, index 2 par ruko, position 3 print karo. Sahi.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya pass 2 tabhi shuru hota hai jab pass 1 ne **poora** naam dekh liya?
- Kya har naam ke liye counts naye bante hain?
- Kya jawab `i + 1` print karta hai, `i` nahi?
- Jab kisi letter ka count 1 na ho, kya −1 print hota hai?
- C++ me kya read `find`, `count` ya array se hai, `[]` se insert karke nahi?
- Kya input tez padha jaata hai, aur output 1 string me bana kar ek baar print hota hai? 10^4 lines tak ho sakti hain.

[[code-tabs]]

C++ aur Java code me har naam ke 3 hisse hain: gino, scan karo, print karo. C++ me reader poora input 1 `fread` se leta hai, aur har naam us buffer me bas ek pointer plus lambai hai, to koi string copy nahi hoti. `int cnt[26] = {0}` har naam ke liye zeros ka naya array hai. Jawab 1 `string` me jaate hain jo 1 `fwrite` se likha jaata hai. Java me `DataInputStream` har naam ke letters 1 dobara use hone wale `byte[]` me padhta hai, aur `new int[26]` naye zeros deta hai. `StringBuilder` 1 `print` ke liye output jamaa karta hai.

> **Note:** `new int[26]` ya `int cnt[26] = {0}` ki keemat har naam par 26 steps hai, jo kuch nahi. Par har naam ke liye saaf kiya gaya bada array dheema ho sakta hai: 10^4 naamon me se har ek ke liye 10^6 counts ka array saaf karna 10^10 steps hai. Jab keys bahut hon aur naam chhote, to hash map jo sirf mili hui keys rakhe, aur `clear()` se saaf ho, behtar tool hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur har naam ke counts dekhte hain. Hum tab rukte hain jab pass 1 khatam ho, jab pass 2 letter dhoondh le, aur jab jawab store ho.

[[visual:unique-dry-run]]

"kolkata" ke liye pass 1 deta hai k → 2, o → 1, l → 1, a → 2, t → 1. Pass 2 k chhodta hai aur o par, index 1 par, rukta hai, to position 2 store karta hai. "pune" me har count 1 hai, to pass 2 turant rukta hai aur 1 store karta hai. "abab" me a → 2 aur b → 2. Pass 2 ko kuch nahi milta aur wo −1 store karta hai. "racecar" me r → 2, a → 2, c → 2, e → 1. Pass 2 e par, index 3 par, rukta hai, aur 4 store karta hai. Output hai 2, 1, −1, 4.

**Time complexity:** lambai L ke naam ke liye O(L): 2 passes, har letter par O(1) kaam. Saare naamon ke liye O(kul lambai), zyada se zyada lagbhag 10^6 steps.

**Space complexity:** 26 counts ke liye O(1) extra (yahan hash map me zyada se zyada 26 keys hoti hain), plus input aur output.

Dilchasp observations:

- **Kuch baatein sirf end me pata chalti hain.** "Theek ek baar" ke liye poora count chahiye, to pehle gino aur baad me faisla karo. Ye 2-pass pattern baar baar wapas aata hai.
- **Chhota key set hash map ko array bana deta hai.** Keys a se z ke saath, `ch − 'a'` perfect hash hai.
- **Padhne se map nahi badalna chahiye.** C++ me sirf `find`, `count` aur `at` shuddh reads hain.

Humne kaise test kiya:

- Brute force, jo har letter haath se ginta hai, ne har chhota test jaancha.
- Aise naam jinka 1st letter baad me repeat ho jabki paar kiya letter unique rahe, 1-pass candidate wale tareeke ko pakadte hain.
- Aise naam jinka 1st letter unique ho, 0-based print ko pakadte hain, jo 0 print karta hai.
- 5 · 10^5 letters ka naam jiska akela unique letter aakhri ho, har position par count wale tareeke ko pakadta hai.
- Bina unique letter ke naam, 1 letter ke naam aur bahut saare chhote naam edges cover karte hain.

Aam galtiyan:

- Naam khatam hone se pehle, 1 pass me faisla karna.
- Position `i + 1` ki jagah index `i` print karna.
- Pichhle naam ke counts dobara use karna.
- Har position ke liye poora count, jaise `s.count(ch)`, call karna.
- Position se pehle unique letter ki jagah alphabet ka sabse chhota unique letter chunna.

Is chapter ke related problems: `first-repeat-ticket` (pehle dekhi gayi pehli value, ek 1-pass sawaal) aur `frequency-of-frequencies` (ginna, aur phir counts ko ginna).

Interview follow-ups:

- **Agar hume aakhri unique letter chahiye?** Wahi pass 1. Pass 2 me right end se ghoomo aur count 1 wale pehle letter par ruko.
- **Agar naam koi bhi character use kar sake, jaise capitals, digits aur spaces?** Bytes ke liye 256 counts ka array use karo, ya character se count tak ka hash map. 2-pass idea nahi badalta.
- **Agar letters 1-1 karke aayein, aur har ek ke baad ab tak ka pehla unique letter batana ho?** Counts aur letters ki ek queue rakho, us order me jis order me wo pehli baar aaye. Har letter ke baad, front se tab tak pop karo jab tak front letter ka count 1 se zyada ho. Queue ka front, agar ho, jawab hai. Har letter ek baar push aur ek baar pop hota hai, to ye har letter par average O(1) hai. Ye 1-pass idea ka sahi version hai: queue un letters ko yaad rakhti hai jo toota hua tareeka bhool gaya. "kolkata" par: k, o, l ke baad queue k, o, l hai aur front k hai. 2nd k par k ka count 2 ho jaata hai, to hum k pop karte hain, aur front o hai. Phir a, t aur 2nd a judte ya repeat hote hain, par o count 1 ke saath front par rehta hai. Aakhri letter ke baad jawab o hai, wahi jo 2-pass tareeka deta hai.
- **Agar hume k-th unique letter chahiye?** Pass 2 me count 1 wale letters gino aur k-th par ruko.
- **Agar hume pehla repeat hone wala letter chahiye, jiski 2nd copy sabse pehle aaye?** Uske liye set ke saath sirf 1 pass chahiye: pehla letter jo milte waqt set me pehle se ho.

**Revision card:** pehla unique letter = frequency map ke saath 2 passes (a se z ke liye 26 counts, ya hash map): poora naam gino, phir left se ghoomo aur pehle count 1 par ruko; `i + 1` ya −1 print karo; O(L). 1 candidate wale single pass me kabhi faisla mat karo, 0-based index kabhi print mat karo, naamon ke beech counts kabhi dobara use mat karo.

**Jab condition poore input par tiki ho, to pehle sab gino, aur uske baad hi chunne ke liye dobara ghoomo.**
