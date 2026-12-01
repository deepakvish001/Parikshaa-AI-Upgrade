## Samasya

**Aarav `s` rupees se shuru karta hai aur Diya 0 se. Din `i` par Diya `a_i` rupees bachaati hai aur Aarav `b_i` rupees. `t` tests me se har ek ke liye wo pehla din print karo jiske end me Diya ke paas Aarav jitne ya usse zyaada paise hon, ya -1 agar `n` dinon me aisa kabhi na ho.**

```
Input:
3
4 5
3 4 6 2
1 2 1 5
3 10
1 1 1
1 1 1
2 1
5 1
2 9

Output:
3
-1
1
```

Pehle test me din 1, 2 aur 3 ke end me Diya ke paas 3, 7 aur 13 rupees hain, aur Aarav ke paas 6, 8 aur 9. Din 3 par wo usse aage nikal jaati hai. Doosre test me dono har din barabar bachaate hain, to Aarav ki 10 rupees ki badhat bani rehti hai. Teesre test me din 1 ke baad Diya ke paas 5 hain aur Aarav ke paas 3.

## Samasya samjho

Apne shabdon me: 2 money boxes, har ek ki ek gullak. Aarav ki gullak `s` rupees ki badhat se shuru hoti hai, Diya ki khaali. Har shaam dono kuch paise daalte hain, har din alag amount. Har shaam ke baad hum 2 gullak compare karte hain. Hume wo pehli shaam chahiye jab Diya ki gullak me Aarav jitne ya usse zyaada paise hon.

Jo phrases maayne rakhte hain:

- **"din `i` ke end me".** Hum tab compare karte hain jab dono us din ke paise daal chuke hon, pehle nahi. Totals running totals hain: din 1 se din `i` tak sab kuch.
- **"kam se kam utne".** Agar dono gullak me bilkul barabar paise hain, to Diya pahunch chuki hai. Ye `>=` comparison hai, `>` nahi. Ye 3 shabd yaad rakhna: is problem ka poora trap inhi me hai.
- **"pehla din".** Ek baar pahunch gayi, to baad ke din maayne nahi rakhte. Wo kisi baad ke din phir peeche ho sakti hai, par jawab phir bhi pehla din hai.
- **"-1 agar aisa kabhi na ho".** Diya saare `n` din peeche reh sakti hai. Tab jawab -1 hai, 0 nahi aur `n` nahi.
- **Limits.** Har test me `n` 10^5 tak hai, aur saare tests par `n` ka sum zyaada se zyaada 10^5 hai. Amounts zyaada se zyaada 1000 hain, aur `s` zyaada se zyaada 10^6. To ek total zyaada se zyaada 10^6 + 10^5 · 1000 hai, lagbhag 1.01 · 10^8. Ye 32-bit `int` me aata hai, par hum phir bhi `long long` aur `long` lete hain, sums ke liye aadat ki tarah.
- **Input ka layout.** Har test me 3 lines hain: `n` aur `s`, phir Diya ke saare amounts, phir Aarav ke saare amounts. Diya ki list pehle aati hai. To din 1 ke amounts input me ek doosre ke paas nahi hain: `a_1` line 2 ki shuruaat me hai, aur `b_1` line 3 ki shuruaat me. Din 1 ko dekhne se pehle hi hume dono lines padhni padti hain.

**Statement me clue.** "Pehla din" aur "din ke end me" shabd ek aise total ke baare me poochte hain jo din-ba-din badhta hai. Ye running total ki taraf ishaara hai: ab tak ka sum rakho, 1 din jodo, check karo, aur pehle chalne wale din par ruk jaao. `n` ke sum ki limit kehti hai ki har test ke dinon par 1 pass hi budget hai; har din ke liye sab kuch dobara jodna bahut dheema hoga. Aur "kam se kam" shabd batate hain ki kaunsa comparison likhna hai.

> **Note:** "Kam se kam" matlab `>=`. "Se zyaada" matlab `>`. "Pahunchna" aur "barabari karna" bhi `>=` hain. Koi bhi code likhne se pehle in shabdon ko operator me badlo, aur operator ko line ke bagal me comment me likho.

## Hal tak pahuncho

**Pehla sawaal:** din `d` par hum theek kya compare karte hain? Diya ka total `a_1 + a_2 + ... + a_d` hai. Aarav ka total `s + b_1 + b_2 + ... + b_d` hai. Hume sabse chhota `d` chahiye jahan Diya ka total Aarav ke total ke `>=` ho.

Chalo chhote cases haath se karte hain.

**Example 1:** `n = 4`, `s = 5`, Diya `3 4 6 2`, Aarav `1 2 1 5`.

**Kyun ye example?** Ye pehla sample hai, aur ye running totals ko kaam karte dikhata hai. Din 1 ke baad: Diya 3, Aarav 5 + 1 = 6. Peeche. Din 2 ke baad: Diya 3 + 4 = 7, Aarav 6 + 2 = 8. Ab bhi peeche, 1 rupee se. Din 3 ke baad: Diya 7 + 6 = 13, Aarav 8 + 1 = 9. Diya aage hai, to jawab 3 hai. Din 4 ki zaroorat hi nahi. Dekho din 2 par wo bahut paas thi par abhi pahunchi nahi: 7, 8 se kam hai. Jo program din ke paise jodne se pehle compare karta, wo totals 0 aur 5, phir 3 aur 6, phir 7 aur 8 dekhta, aur jawab 1 din der se dekhta.

**Example 2:** `n = 3`, `s = 10`, dono `1 1 1` bachaate hain.

**Kyun ye example?** Ye jawab -1 dikhata hai. 10 rupees ka gap kabhi nahi badalta, kyunki dono har din same amount daalte hain. Saare 3 din ke baad Diya ke paas 3 hain aur Aarav ke paas 13.

**Example 3:** `n = 2`, `s = 4`, Diya `3 3`, Aarav `1 1`.

**Kyun ye example?** Ye tie hai. Din 1 ke baad: Diya 3, Aarav 5. Din 2 ke baad: Diya 6, Aarav 6. Dono gullak me same paise hain. "Kam se kam utne" sach hai, to jawab 2 hai. Ye example samples me nahi hai. Ye yaad rakhna.

**Example 4:** `n = 3`, `s = 1`, Diya `5 1 1`, Aarav `1 9 1`.

**Kyun ye example?** Diya din 1 par pahunch jaati hai: 5 aur 2. Din 2 par wo phir peeche ho jaati hai: 6 aur 11. Jawab phir bhi 1 hai, kyunki sawaal pehle din ka hai. Jo solution "wo din jiske baad wo aage hi rahe" dhoondhta hai, wo alag jawab dega.

Problem ko dekhne ka ek saaf tareeka hai. **Gap** kaho wo paise jo Aarav ke paas Diya se zyaada hain. Ye `s` se shuru hota hai. Din `i` par ye `b_i - a_i` se badalta hai: jis din Diya zyaada bachaati hai us din ghatta hai, aur jab Aarav zyaada bachaata hai tab badhta hai. Diya theek tab pahunchti hai jab gap `<= 0` ho. Example 1 me gap 5, phir 3, phir 1, phir -4 hota hai. Pehli `<= 0` wali value din 3 par aati hai.

Yahi test ek table me, har din ki 1 row:

| din | Diya ka total | Aarav ka total | gap | pahunchi? |
|---|---|---|---|---|
| 1 | 3 | 6 | 3 | nahi |
| 2 | 7 | 8 | 1 | nahi |
| 3 | 13 | 9 | -4 | haan, ruko |
| 4 | 15 | 14 | -1 | zaroorat nahi |

Table ko upar se padhna aur pehle "haan" par rukna hi algorithm hai. Aakhri row dikhati hai ki hum din 4 ko dekhte bhi nahi.

Gap upar-neeche ho sakta hai. To jin dinon Diya pahunchi hui hai wo end me ek block nahi hain. Isiliye yahan hum dinon par binary search nahi kar sakte: condition ek baar sach hone ke baad sach nahi rehti. Din 1 se seedha scan bilkul sahi hai, aur tez bhi.

**Lalchaane wala galat raasta.** "Barabari karna" sunne me "aage nikalna" jaisa lagta hai, aur bahut log `if (diya > aarav)` likhte hain. Samples check karo: sample 1 me jawab 3, -1 aur 1 hain, aur har jawab wale din Diya strictly aage hai, to `>` same output deta hai. Sample 2 bhi pass hota hai. **Lekin ye galat jawab deta hai!** Example 3 par din 2 ko totals barabar hain, `>` wala code nahi rukta, aur din 2 aakhri din hai, to wo 2 ki jagah -1 print karta hai. Lambe test me wo kisi baad ke din rukega jahan Diya aakhirkaar strictly aage nikle, jo utna hi galat hai. Hidden tests me exact ties wale bahut din hain, aur ye code unme fail hota hai.

### Brute force

Shabdon ko seedha follow karo. Din 1 se `n` tak har din `d` ke liye Diya ke pehle `d` amounts aur Aarav ke pehle `d` amounts shuru se jodo, aur pehle `d` par ruko jahan Diya ka sum kam se kam `s` plus Aarav ka sum ho.

```
for d in 1..n:
    if sum(a[1..d]) >= s + sum(b[1..d]):
        return d
return -1
```

Ye saaf sahi hai, kyunki ye definition hi hai. Par din `d` me `d` additions lagte hain, to 10^5 dinon wale test me lagbhag 10^10 / 2 additions. Ye bahut zyaada dheema hai. Ise hum chhote tests ke checker ki tarah rakhte hain.

### Optimal

Brute force din 2 ke liye din 1 dobara jodta hai, din 3 ke liye phir se, aur aise hi. Iski jagah pichhle din ke dono totals rakho aur sirf naya din jodo:

```
diya = 0
aarav = s
for i in 1..n:
    diya = diya + a[i]
    aarav = aarav + b[i]
    if diya >= aarav:        # at least as much: >=, not >
        return i
return -1
```

Ye sahi kyun hai? Din `i` ke loop body ke baad `diya` `a_1 + ... + a_i` ke barabar hai aur `aarav` `s + b_1 + ... + b_i` ke. Ye din 1 se pehle sach hai (0 aur `s`), aur har round har taraf theek 1 din aur jodta hai. To din `i` ka check theek wahi hai jo brute force `d = i` ke liye karta hai. Hum din order me check karte hain aur pehli safalta par return karte hain, to sabse chhota aisa din return hota hai. Agar koi din pass nahi hota, to -1 return hota hai.

Har din me 2 additions aur 1 comparison, to test `O(n)` ka hai, aur poora input `O(n ka sum)`, zyaada se zyaada 10^5 steps.

**Jaldi rukne par ek baat.** Upar ka loop jawab wale din `return` ya `break` se rukta hai. Yahan ye theek hai **kyunki poora test pehle hi padha ja chuka hai**: hum `n`, `s`, poora `a` aur poora `b` pehle arrays me padhte hain, aur uske baad hi scan karte hain. Agar tum amounts scan ke andar din-ba-din padhoge aur jawab par `break` karoge, to is test ke bina padhe amounts input me reh jaayenge, aur agla test unhe apna `n` aur `s` samajh kar padhega. Ye ek alag trap hai, aur is chapter ka sibling problem `early-exit-reader` usi par bana hai. Yahan hum pehle padh kar aur baad me scan karke usse bachte hain.

> **Note:** Poora test memory me padho, phir compute karo. Tab compute wale loop me `break` nuksaan nahi karta. Padhne wale loop me `break` bug hai.

**C++ details.** `ios::sync_with_stdio(false)` ke baad `cin` se padho. `a` aur `b` ko 2 vectors me rakho, phir scan karo. Totals `int` me aate hain, par `long long` ka koi kharcha nahi aur limits badhne par ye bachaata hai. Output ko `'\n'` ke saath 1 string me banao.

**Java details.** Tez byte reader ya `StreamTokenizer` use karo, `Scanner` kabhi nahi. 2 arrays rakho, scan karo, aur har jawab `StringBuilder` me jodo. `diya` aur `aarav` ko test loop ke **andar** declare karo, taaki har test 0 aur `s` se shuru ho. Loop ke bahar ya class ke field ki tarah declare kiya variable pichhle test ke paise rakhe rehta hai.

## Code likho

Type karne se pehle statement se ek checklist:

- Kya har test me Aarav ka total `s` se aur Diya ka 0 se shuru hota hai?
- Kya hum compare se pehle din ke paise jodte hain, taaki "din ke end me" compare ho?
- Kya comparison `>=` hai?
- Kya hum din 1 se gin kar print karte hain, aur koi din na ho to -1?
- Kya scan ke jaldi rukne se pehle poora test padh liya gaya hai?

[[code-tabs]]

Python version poora input ek saath `sys.stdin.buffer.read().split()` se padhta hai aur tokens par ek position `pos` ke saath chalta hai. Har test ke liye wo Diya ke `n` tokens aur agle `n` Aarav ke leta hai, `pos` ko dono lists ke aage le jaata hai, aur uske baad hi scan karta hai. To scan din 1 par ruk bhi jaaye, `pos` pehle se agle test par hai. C++ aur Java versions yahi 2 arrays ke saath karte hain.

Saare 5 versions pehle `n`, `s` aur dono lists padhte hain. Phir 2 running totals rakhte hain, har din ke baad `>=` se compare karte hain, aur pehli safalta par rukte hain. Har version har test ki 1 line print karta hai.

## Jaancho aur seekho

Chalo sample 1 par code ko chalte hue dekhte hain.

[[visual:savings-race-dry-run]]

Pehle test me totals 3 aur 6, phir 7 aur 8, phir 13 aur 9 hain, aur scan din 3 par rukta hai. Doosre test me Diya ke 1, 2 aur 3 ke saamne 11, 12 aur 13 hain: koi din nahi chalta, to -1. Teesre test me pehla din hi 5 aur 3 deta hai, to jawab 1 hai.

Pehle 2 samples chalao. Phir wo cases chalao jo galat ideas todte hain:

- `2 4` / `3 3` / `1 1`: din 2 par tie. Expected 2. `>` wala version -1 print karta hai.
- `1 3` / `5` / `2`: Diya din 1 par 5 aur 5 se pahunchti hai. Expected 1. `>` wala version -1 print karta hai.
- `3 1` / `5 1 1` / `1 9 1`: din 1 par pahunchi, baad me peeche. Expected 1.
- Koi bhi test jiska jawab din 1 hai: jo version loop index `i` me 1 jode bina print karta hai, wo 0 print karta hai.

Phir stress test: brute force ko solution ke against bahut saare chhote random tests par chalao, amounts 1 se 5, taaki ties bahut baar aayein.

```
for i in $(seq 1 300); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 solution.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Saare 300 rounds match hue. Solution ki jagah `>` wala version rakhne par loop round 1 me ruk gaya: 1 se 5 tak ke amounts wale 50 chhote tests me jawab wale din tie lagbhag har baar aata hai.

Time ke liye: sabse bade input me kul 10^5 din hain. Python solution lagbhag 0.06 seconds me chalta hai, aur C++ solution lagbhag 0.02 seconds me.

**Time complexity:** har test me O(n), input ke liye O(`n` ka sum).

**Space complexity:** 1 test ki 2 lists ke liye O(n). Scan ko khud sirf 2 totals chahiye.

Dilchasp baatein:

- **Running total `O(n^2)` ko `O(n)` bana deta hai.** Har din pichhle din ka total dobara use karta hai.
- **Gap wala nazariya.** Diya tab pahunchti hai jab `s - (a_1 - b_1) - ... - (a_d - b_d) <= 0`. Track karne ke liye 1 number kaafi hai.
- **Yahan binary search nahi.** Gap upar-neeche hota hai, to "pahunchi" phir se jhooth ho sakta hai. Binary search ko aisi condition chahiye jo ek baar sach hokar sach hi rahe. Agar Aarav din 0 ke baad kuch na bachaata, to gap sirf ghatta, aur prefix totals par search chal jaata.

Aam galtiyan:

- Din ke paise jodne se pehle compare karna, jo pichhle din ka end check karta hai.
- Din `i + 1` ki jagah 0-based index `i` print karna.
- Har test ke liye `diya` ko phir se 0 se shuru na karna.
- **Is problem ka trap: `>` ya `>=`, tie ka rule.** "Kam se kam utne", "pahunchna" aur "barabari karna" sab me barabari shaamil hai. Yahan samples me jawab wale din koi tie nahi, to `>` wala code saare samples pass kar leta hai. Phir hidden test me ek din aata hai jab dono gullak me bilkul same paise hain, aur wo code kisi baad ke din tak chala jaata hai ya -1 print karta hai. Yahi galti `lower_bound` ki jagah `upper_bound` ke roop me aati hai, jab tum sorted prefix totals me wo pehla total dhoondhte ho jo kisi target ke kam se kam barabar ho. Har submit se pehle wo comparison dhoondho jo jawab tay karta hai, uske liye statement ke shabd dobara padho, aur 1 aisa case test karo jahan 2 taraf bilkul barabar hon.

Related problems: is chapter me `balance-sign-check` (har step ke baad check hone wala running total) aur library algorithms wale chapter me `target-day-prefix` (wo pehla din jab prefix total target tak pahunchta hai, `lower_bound` se, jahan yahi tie rule `lower_bound` aur `upper_bound` ke beech faisla karta hai).

Interview follow-ups:

- **Agar wo pehla din chahiye jab Diya strictly aage ho?** `>=` ko `>` se badlo. Operator shabd tay karte hain, aadat nahi.
- **Agar Aarav bachaana band kar de, yaani har `b_i` 0 ho, aur `q` alag head starts `s` hon?** Tab Diya ka total sirf badhta hai, to prefix totals ek baar banao aur har `s` ke liye pehla prefix total binary search karo jo `>= s` ho: yahi `lower_bound` hai. `upper_bound` se tumhe pehla total `> s` milega, jo ties par galat hai.
- **Agar Diya paise nikaal bhi sake, yaani koi `a_i` negative ho?** Scan nahi badalta: din ke amounts jodo aur compare karo. Sirf gap wali tasveer badalti hai, kyunki ab Diya ke dinon par bhi gap badh sakta hai. Dhyaan rakho ki totals ab bhi fit hon: bade negative amounts ke saath `long long` aur `long` use karo.
- **Agar har wo din print karna ho jab Diya pahunchi hui hai?** Saare `n` din bina ruke scan karo aur gap `<= 0` wala har din jodo.

**Code se pehle "kam se kam" ko `>=` me badlo, aur ek tie test karo: samples shaayad hi kabhi wo 1 case dikhate hain jahan `>` aur `>=` alag jawab dete hain.**
