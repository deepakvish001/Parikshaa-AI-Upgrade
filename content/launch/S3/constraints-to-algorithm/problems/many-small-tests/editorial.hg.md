## Samasya

**`t` vans hain, aur har van ke paas 1 se 10^6 tak ke PIN codes wale parcels ki list hai. Har van ke liye print karo ki uski list me kitne alag PIN codes hain. Saari vans milkar zyada se zyada 2 · 10^5 parcels le jaati hain.**

```
Input:
3
3
5 2 5
2
5 7
4
1 1 1 1

Output:
2
2
1
```

Van 1 PIN codes 5 aur 2 par jaati hai, to wo 2 stops karti hai. Van 2 5 aur 7 par jaati hai, to wo bhi 2 stops karti hai. Isse fark nahi padta ki van 1 bhi 5 par gayi thi: har van alag se gini jaati hai. Van 3 ke 4 parcels hain, sab PIN code 1 ke, to wo sirf 1 stop karti hai.

## Samasya samjho

Turant hal par mat koodo. Ek van ka kaam aasaan hai. Asli samasya limits me chhupi hai, to unhe dhyan se padhte hain.

> **Note:** Interview me jab samasya me kai test cases hon, poochho: "Kya saare tests ke kul size par koi limit hai?" Yahan hai: n ka jod zyada se zyada 2 · 10^5 hai. Ye ek vaakya badal deta hai ki tumhe apna kaam kaise ginna hai.

Statement ko tod kar dekho:

- **Kai vans.** Har van ek alag chhoti samasya hai. Uska jawab baaki vans par depend nahi karna chahiye.
- **Alag PIN codes.** Agar 3 parcels ek hi PIN code par jaate hain, to wo phir bhi 1 stop hai.
- **1 se 10^6 tak PIN codes.** Ye itne chhote hain ki 10^6 + 1 size ke array me index ban sakein.
- **n ka jod zyada se zyada 2 · 10^5.** Yahi asli limit hai. Ek van badi ho sakti hai, ya bahut si chhoti vans ho sakti hain, par parcels ki kul ginti chhoti hai.

Jod wali limit kya allow karti hai? Input ke kai shapes iske neeche aate hain. 2 · 10^5 parcels wali 1 van ho sakti hai, ya 200 parcels wali 1000 vans, ya 2 parcels wali 10^5 vans. In sab ka total same hai, 2 · 10^5. Achha solution **har** shape ke liye tez hona chahiye, to uski cost total par depend honi chahiye, is par nahi ki parcels vans me kaise baante gaye.

Hal pata nahi, par dhaancha pata hai:

```
stops(vals) -> number of different values in vals
called once per van
```

### Input ke sawaal

- Kitni vans? **1 se 10^5 tak.**
- Ek van me kitne parcels? **Kam se kam 1.** Agar akeli van ho, to usme saare 2 · 10^5 parcels ho sakte hain.
- PIN code kitna bada? **1 se 10^6 tak.** 10^6 + 1 chhote numbers ka array sirf kuch MB hai.
- Kul kitne numbers? Zyada se zyada 10^5 counts n plus 2 · 10^5 PIN codes. Padhna tez ho to inhe padhna sasta hai.

### Output ke sawaal

- Kitni lines? **Theek t**, har van ki ek, input ke kram me.
- Sabse chhota jawab kya? **1**, kyunki har van me kam se kam 1 parcel hai.
- Sabse bada kya? Van ke parcels ki ginti, jab sab alag hon.

## Hal tak pahuncho

Chalo kuch vans haath se karte hain.

**Example 1:** vans `5 2 5`, `5 7`, `1 1 1 1` → 2, 2, 1.

**Kyun ye example?** Ye sample hai. PIN code 5 2 alag vans me aata hai. Agar van 2 shuru karte waqt van 1 ka kuch bacha rahe, to van 2 ka jawab galat hoga.

**Example 2:** vans `4 4`, `4 4`, `4 4` → 1, 1, 1.

**Kyun ye example?** Har van same hai. Jo method vans ke beech safai bhool jaata hai wo 1, 0, 0 print karta hai: van 2 se aage code 4 pehle se dekha hua lagta hai.

**Example 3:** 1 parcel wali 10^5 vans → 1 ki 10^5 lines.

**Kyun ye example?** Isme sabse zyada vans hain. Har van chhoti hai, to jo bhi kaam van ke size par depend nahi karta, jaise badi table saaf karna, wo 10^5 se guna ho jaata hai.

**Example 4:** 2 · 10^5 parcels wali 1 van.

**Kyun ye example?** Isme sabse badi van hai. Jo bhi kaam van ke size se tez badhta hai, jaise har pair compare karna, wo yahan dikhega.

Observations:

- Ek van ke liye natural auzaar hai **marker table**: 10^6 + 1 size ka array `seen`, jahan `seen[v]` batata hai ki is van me PIN code v pehle mil chuka hai ya nahi.
- Nayi van shuru hone par table **khaali** dikhni chahiye.
- To poora sawaal ye hai: **table ko sasta me phir se khaali kaise karein?**

### Brute force

Ek van ke liye marker idea ye hai:

```
count = 0
for each v in the van's list:
    if seen[v] is 0:
        seen[v] = 1
        count = count + 1
answer = count
```

Har PIN code pehli baar dikhte hi mark hota hai, aur tabhi gina jaata hai. Repeat ko mark milta hai aur wo chhoot jaata hai. `5 2 5` par 5 mark aur gina jaata hai, 2 mark aur gina jaata hai, doosre 5 ko apna mark milta hai, aur jawab 2 hai.

Ab agli van. Saaf shuru karne ka sabse seedha tareeka hai har van se pehle poori table saaf karna:

```
for each van:
    set all 10^6 + 1 slots of seen to 0
    count as above
```

Ye sahi hai. Ab steps gino, jaisa ye chapter sikhata hai. Safai 10^6 + 1 steps leti hai, **har van ke liye**. n parcels wali van ki ginti n steps leti hai. Saari vans par ye hai:

```
clearing: t * (10^6 + 1)    up to 10^5 * 10^6 = 10^11
counting: sum of n          up to 2 * 10^5
```

Chalo upar ke 3 shapes is ginti me daalte hain:

```
shape                      t        clearing        counting
1 van, 200000 parcels      1        10^6            2 * 10^5
1000 vans, 200 each        1000     10^9            2 * 10^5
100000 vans, 2 each        100000   10^11           2 * 10^5
```

Parcels ka total same, par safai ki cost t ke saath badhti hai. Pehla shape tez hai, doosra pehle hi 1 second ke kinare par hai, aur teesra bekaar hai.

Safai poori tarah haavi hai, aur use parwah nahi ki vans kitni chhoti hain. Example 3 me har van me 1 parcel hai, phir bhi har ek 10^6 slots ki keemat chukati hai. C++ me `int` table par `memset` ke saath ye har van ke liye 4 MB memory hai, kul lagbhag 4 · 10^11 bytes. `memset` bahut tez hai, par itna nahi: hamari machine par is version ne us test par lagbhag 19 seconds liye. Time limit 1 second hai.

> **Note:** "n ka jod zyada se zyada X hai" ka matlab hai setter poore input par X ke anupaat me kaam allow karta hai. Jo bhi step **har test case** ke liye kuch kharch karta hai, n se independent, wo t se guna hota hai. t = 10^5 ke saath, har test ke 10^4 steps bhi 10^9 hain.

Python me yahi galti aksar maasoom lagti hai: vans ke loop ke andar `seen = [0] * 1000001`. Ye har van ke liye 10^6 + 1 zeros ki nayi list banata hai. Ye bheys badle wahi 10^11 steps hain, aur C++ se bahut dheema.

To brute force sahi hai par bahut dheema. Phir bhi ye kaam ka hai: ye dikhata hai ki asli cost safai me hai, ginti me nahi.

### Optimal

Dekho ek van sach me table ke saath kya karti hai. Ye `seen[v] = 1` sirf **apni list** ke PIN codes ke liye set karti hai. Baaki har slot ab bhi 0 hai. To table ko phir khaali karne ke liye hume sirf wo kuch marks undo karne hain. Aur hum theek jaante hain wo kaunse slots hain: van ki apni list batati hai.

```
make seen once, all 0
for each van with list vals:
    count = 0
    for each v in vals:
        if seen[v] is 0:
            seen[v] = 1
            count = count + 1
    for each v in vals:
        seen[v] = 0
    print count
```

Doosra loop usi list par phir chalta hai aur har use hue slot ko wapas 0 karta hai. Kai baar aaya PIN code kai baar 0 hota hai, jo nuksaan nahi karta. Loop ke baad van ka chhua har slot phir 0 hai, aur baaki slot kabhi chhue hi nahi gaye. To table poori khaali hai, bilkul shuruaat jaisi.

Chalo ise Example 1 par chalate hain:

```
van 1, list 5 2 5:  mark 5 (count 1), mark 2 (count 2), 5 is marked: skip
                    unmark 5, unmark 2, unmark 5        -> answer 2
van 2, list 5 7:    5 is unmarked again: mark 5 (count 1), mark 7 (count 2)
                    unmark 5, unmark 7                  -> answer 2
van 3, list 1 1 1 1: mark 1 (count 1), 3 skips
                    unmark 1 four times                 -> answer 1
```

Ab steps gino. n parcels wali har van ginne ke n steps aur safai ke n steps leti hai. Saari vans par ye 2 · (n ka jod) ≤ 4 · 10^5 steps hai. Table **ek baar** banti hai, jo ek hi baar 10^6 steps leti hai, har van ke liye nahi. To kul lagbhag 1.4 · 10^6 steps, t chahe jo ho. 10^11 gayab.

**Reset ki zaroorat hi kyun?** Chalo lalchaane wala shortcut dekhte hain: table ek baar banao aur use **kabhi** saaf mat karo, kyunki "parcel to parcel hai". **Lekin ye galat jawab deta hai!** Example 1 par van 2 ko van 1 se 5 pehle se marked milta hai. Ye sirf 7 ginti hai aur 2 ki jagah 1 print karti hai. Example 2 par ye 1, 0, 0 print karta hai. Har van ki shuruaat me table khaali honi chahiye, aur hamara doosra loop hi use sasta me aisa banata hai.

Kya safai ka kram maayne rakhta hai? Nahi. Doosre loop ka har step sirf 0 likhta hai, aur pehle se 0 wale slot me 0 likhne se kuch nahi badalta. To hum ulte kram me bhi saaf kar sakte the. Usi list par usi kram me chalna bas sabse seedha hai.

Kabhi kabhi input tumhe chhue gaye cells ki list muft me nahi deta. Jaise, grid par search cells ko aise kram me visit kar sakta hai jo kahin store nahi. Tab apni list rakho: jab bhi koi cell mark karo, uska index ek vector `touched` me bhi daalo. Test ke aakhir me `touched` par chalo, un cells ko saaf karo, aur vector khaali karo. Cost phir se utni hi hai jitna test ne sach me kiya.

> **Note:** "Jo badla use undo karo" ek general trick hai. Jab bhi test case kisi badi structure ke sirf kuch cells chhuta hai, wahi cells saaf karo, poori structure nahi. Agar input pehle se list nahi deta, to chhuye cells ki list khud rakho.

**Doosra sasta tareeka: stamps.** 0 aur 1 ki jagah `seen[v]` me us van ka number rakho jisne use aakhri baar mark kiya, vans ko 1 se number karke. Van k v ko naya ginti hai jab `seen[v] != k`, aur phir `seen[v] = k` set karti hai. Purani van ke mark ka number chhota hai, to wo bas nahi ginta, aur kabhi kuch saaf nahi karna padta. Isme `bool` table ki jagah `int` table lagti hai, par doosra loop bachta hai. Dono tareeke O(n ka jod) lete hain.

**Har van ke liye hash set ka kya?** Python me `len(set(vals))` yahan sahi aur tez hai, kyunki set banana lagbhag n steps leta hai. Naya khaali set lagbhag kuch kharch nahi karta, 10^6 + 1 zeros ki nayi list ke ulat. C++ me har van ka `unordered_set` bhi chalta hai, aur har list sort karke jahan value badle wahan ginna bhi, har van O(n log n) me. Sab pass hote hain. Marker table isliye dikhayi gayi kyunki wo sabse tez hai, aur kyunki wo safai ki cost sikhati hai, jo tumhe badi structures ke saath phir milegi.

**Memory:** table me 10^6 + 1 slots hain. C++ me `bool` ya Java me `boolean` ke roop me ye lagbhag 1 MB hai. `int` ke roop me 4 MB hota. Dono 256 MB se bahut neeche hain. Python ki chhote numbers ki list lagbhag 8 MB leti hai, jo phir bhi theek hai.

## Code likho

Code se pehle sanity checks:

- Kya table **ek baar** bani, vans ke loop ke bahar?
- Har van ke baad kya **sirf van ke apne PIN codes** wapas 0 hote hain?
- Kya table ka size **10^6 + 1** hai, taaki index 10^6 valid ho?
- Kya input tez padha jaata hai? 3 · 10^5 tak numbers aur 10^5 output lines ho sakti hain. C++ me sync band karo; Java me `Scanner` se bacho; output ek string me banakar ek baar print karo.

[[code-tabs]]

C++ aur Java code line by line ek jaisa hai: ek `bool` / `boolean` table, mark karke ginne ka ek loop, unmark karne ka ek loop. Python me table module-level list hai, ek baar bani. JavaScript me ye 10^6 + 1 size ka `Uint8Array` hai, ye bhi ek baar bana.

> **Note:** Agar tumhara solution samples pass kare par bahut chhote cases wale test par TLE aaye, to wo sab dhoondho jo tum **har test** par karte ho aur n par depend nahi karta: arrays saaf karna, badi tables banana, `endl` se print karna bhi. Yahi wo cost hai jise t guna karta hai.

## Jaancho aur seekho

Chalo code ko 2 vans, `5 2 5` aur `5 7`, par chalate hain aur marks ko set aur saaf hote dekhte hain.

[[visual:vans-dry-run]]

Van 1 me 5 aur 2 naye hain, to count 2 tak jaata hai. Doosra 5 pehle se marked hai aur chhoot jaata hai. Phir safai loop 5, 2 aur 5 ke slots wapas 0 karta hai. Van 2 me 5 phir naya hai, kyunki uska mark hata diya gaya, aur 7 bhi. Count 2 hai. Safai ke bina 5 van 1 se marked rehta, aur van 2 ko 1 milta.

1 parcel wali 10^5 vans ke test par ye code C++ me kuch das milliseconds me chalta hai. Poori table saaf karne wale version ne usi test par lagbhag 19 seconds liye. Dono, yani 2 programs me 1 loop ka fark hai, aur wo jo jawab print karte hain wo same hain. Sirf safai ki cost alag hai, 1000 guna se zyada.

**Time complexity:** vans ke liye O(n ka jod), plus table banane ke liye ek baar O(10^6): kul lagbhag 1.4 · 10^6 steps. Har van par poori table saaf karna O(t · 10^6) tha, 10^11 tak.

**Space complexity:** table ke liye O(10^6), ek baar bani.

Dilchasp baatein:

- **Jod wali limit budget tay karti hai.** Allowed kaam saare tests ke kul size ke anupaat me hai, t guna sabse bade test ke nahi.
- **Har test ka overhead chhupi cost hai.** 10^6 slots saaf karna ek baar sasta lagta hai aur 10^5 baar jaanleva hai.
- **Van apna footprint jaanti hai.** PIN codes ki list hi saaf karne wale slots ki list hai.

Humne kaise test kiya:

- Brute force, har van ke liye naya Python `set`, ne har chhota case jaancha.
- 1 parcel wali 10^5 vans har van par poori table saaf karne ko pakadti hain, C++ aur Python dono me.
- Wahi kuch PIN codes share karne wali bahut si vans missing reset ko pakadti hain.
- Saare 2 · 10^5 parcels wali 1 van sabse badi akeli list test karti hai.

Aam galtiyan:

- Har test case ke liye poori table saaf karna ya dobara banana.
- Test cases ke beech bilkul safai na karna.
- 10^6 size ki table, jisse PIN code 10^6 range ke bahar ho.
- 10^5 test cases ke saath dheema input ya output.

Is chapter ki related samasyayein: `test-case-budget` (kai test cases wale input ka kul kaam ginna) aur `count-inversions-small` (jahan limit 1 input ke liye O(n^2) allow karti hai, ek alag tarah ka budget).

Interview follow-ups:

- **Agar har van sabse common PIN code poochhe to?** Marks ki jagah count table lo: `cnt[v]` += 1, aur saath saath best track karo. Safai usi tarah karo, list par chalkar har `cnt[v]` wapas 0 karke.
- **Agar har van poochhe ki kitne PIN codes theek ek baar aate hain to?** Count table lo. Pehle list par chalo aur har parcel ke liye `cnt[v]` me 1 jodo. Phir dobara chalo aur un parcels ko gino jinka `cnt[v]` 1 hai. Aise PIN code ka sirf 1 parcel hai, to wo theek ek baar gina jaata hai. Teesri baar chalkar har `cnt[v]` wapas 0 karo. Phir bhi har van O(n).
- **Agar PIN codes 10^18 tak ho sakein to?** Table namumkin hai. Har van ke liye hash set lo, ya van ki list sort karo. Dono har van lagbhag n ya n log n lete hain, to kul ab bhi theek hai.
- **Agar t 10^5 ho par n ke jod ki koi limit na ho to?** Tab ek input bahut bada ho sakta hai, aur koi method use padhne se nahi bach sakta. Jod wali limit isliye hai ki input padhna khud sasta rahe.
- **Stamp table kaisi hai?** Ye safai loop bachati hai, par agar test cases bahut zyada hon, to stamps ko kaafi bada type chahiye. t ≤ 10^5 ke saath `int` stamp bahut hai.

**Revision card:** n ka jod ≤ 2 · 10^5 → kul kaam O(n ka jod). 10^6 + 1 size ki ek marker table, ek baar bani. Har test: mark karke gino, phir sirf usi test ki values unmark karo. Har test par 10^6 slots saaf karna 10^5 tests ke liye 10^11 hai; reset na karne se baad ke tests kam ginte hain.

**Kaam poore input par gino. Har test case par ek baar chukayi chhoti cost tab chhoti nahi rehti jab 10^5 test cases hon.**
