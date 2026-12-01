## Samasya

**`t` registers hain. Register `n` signs ki string hai: `+` jab koi reader reading room me aata hai, `-` jab koi reader bahar jaata hai. Register shuru hone par kuch readers pehle se andar ho sakte hain, aur koi khaali kamre se bahar nahi ja sakta. Har register ke liye shuru me sabse kam readers print karo, aur, us shuruaat ke saath, kisi bhi pal andar readers ki sabse badi ginti.**

```
Input:
3
4
++-+
2
--
5
+-+--

Output:
0 2
2 2
1 2
```

`++-+` me kisi ke jaane se pehle readers aate hain, to shuru me 0 readers kaafi hain, aur bheed 2 tak pahunchti hai. `--` me 2 readers jaate hain, to shuru me kam se kam 2 andar the; sabse badi bheed wahi 2 hain, shuruaat par. `+-+--` me 5th sign kamre ko shuruaat se 1 neeche le jaata hai, to shuru me 1 reader andar raha hoga, aur bheed zyaada se zyaada 2 hai.

## Samasya samjho

Kahaani: Selvi Chennai ki ek library me reading room ki desk chalaati hai. Har aane wale reader ke liye wo `+` likhti hai aur har jaane wale ke liye `-`. Usne un readers ko nahi gina jo uski shift shuru hone par pehle se wahan the. Kahaani ke bina: `+1` aur `-1` steps ki string, ek anjaan shuruaati value jo chalte total ko 0 ya usse upar rakhe, aisi sabse chhoti shuruaati value, aur phir chalta total jis sabse badi value tak pahunchta hai.

Is chapter me topic tags nahi, to clue statement se aana chahiye.

**Statement me clue.** Statement ke 3 hisse tool ki taraf ishaara karte hain.

- **"`+` when a reader walks in and `-` when a reader walks out".** Har sign 1 number, bheed, ko theek 1 se badalta hai. 2 ulte symbols ki string jo counter ko upar-neeche karti hai brackets `(` aur `)` ki string jaisi hi shape hai: bheed "depth" hai.
- **"Nobody can walk out of an empty room".** Ye *har pal* ka rule hai, sirf shift ke end ka nahi. Har ek sign ke baad bheed 0 ya usse zyaada honi chahiye.
- **"At any moment of the shift, the start included".** Phir se har pal. Sabse badi bheed bilkul shuruaat par ho sakti hai, kisi sign se pehle, jaise `--` me.

> **Note:** Jab statement "at any moment" ya "never" kahe, to wo input ke har prefix ke baare me hai, total ke baare me nahi. Aise shabdon ko "har step ke baad check karo" padho.

2 numbers kya nahi hain:

- Pehla number "`-` signs ki ginti" nahi hai. `+-` me pehle ek reader aata hai aur wahi reader ja sakta hai, to shuru me 0 readers kaafi hain.
- Pehla number "minus minus plus" bhi nahi, jaise hum dekhenge; wo sirf aakhri total hai.
- Doosra number "`+` signs ki ginti" nahi hai. `+-+-` me 2 aagman hain, lekin ek saath kabhi 1 se zyaada reader andar nahi.

Size: `n` ka sum `2 · 10^5` tak, to har register par 1 walk plan hai.

Hal ka dhaancha:

```
read t -> for each register: walk the signs, keep the change, its lowest and highest values -> print -low and -low + high
```

## Hal tak pahuncho

Maan lo `start` shuruaat me readers ki ginti hai. Pehle `i` signs ke baad bheed `start + change_i` hai, jahan `change_i` un `i` signs me (`+` ki ginti) minus (`-` ki ginti) hai. Saath hi `change_0 = 0` maano, kisi sign se pehle ka pal.

**Step 1: `start` ko kya maanna chahiye?** Bheed kabhi negative nahi ho sakti: 0 se `n` tak har `i` ke liye `start + change_i ≥ 0`. To har `i` ke liye `start ≥ -change_i`. In me sabse kadi shart sabse neeche wale point par hai. `change_0, change_1, ..., change_n` me sabse chhoti value ko `low` kaho. Kyunki `change_0 = 0`, `low` kabhi positive nahi. Rule ban jaata hai `start ≥ -low`, aur sabse kam readers theek ye hain:

```
start = -low
```

Ye kaafi hai: `start = -low` ke saath har bheed `start + change_i ≥ -low + low = 0` hai.

**Step 2: sabse badi bheed.** Us start ke saath `i` signs ke baad bheed `start + change_i` hai. Ye wahan sabse badi hai jahan `change_i` sabse bada hai. `change_0, ..., change_n` me sabse badi value ko `high` kaho; ye kam se kam 0 hai. Tab:

```
largest = start + high = -low + high
```

**Example 1:** `++-+`.

**Kyun ye example?** Ye kabhi neeche nahi jaata. Badlaav 0, 1, 2, 1, 2 chalta hai. To `low = 0` aur `high = 2`. Jawab `0 2` hai. Shuru me kisi ka andar hona zaroori nahi tha.

**Example 2:** `--`.

**Kyun ye example?** Ye dikhata hai ki sabse badi bheed shuruaat par ho sakti hai. Badlaav 0, -1, -2 chalta hai. To `low = -2`, `start = 2`, aur `high = 0` (kisi sign se pehle ka pal). Jawab `2 2` hai. Agar `high` me `change_0 = 0` shaamil karna bhool jao, to `high = -1` loge aur `2 1` print karoge, jo galat hai: dopahar ko 2 readers the.

**Example 3:** `-+`.

**Kyun ye example?** Ye sabse chhota register hai jiska sabse neecha point end par nahi. Badlaav 0, -1, 0 chalta hai. Aakhri badlaav 0 hai, to end par "aane se zyaada readers gaye" galat hai. Lekin 1st sign ke baad badlaav -1 hai: kisi ke aane se pehle ek reader bahar gaya. To shuru me 1 reader tha, aur jawab `1 1` hai.

**Example 4:** `++---++++`.

**Kyun ye example?** Badlaav 0, 1, 2, 1, 0, -1, 0, 1, 2, 3 chalta hai. Sabse neecha point, -1, beech me hai, aur sabse ooncha, 3, end par. To `start = 1` aur sabse badi bheed `1 + 3 = 4` hai. Shuru me 1 reader ke saath replay karke check karo: 1, 2, 3, 2, 1, 0, 1, 2, 3, 4. Kabhi 0 se neeche nahi, aur top 4 hai.

| Register | Badlaav | `low` | `high` | Jawab |
|---|---|---|---|---|
| `++-+` | 0 1 2 1 2 | 0 | 2 | `0 2` |
| `--` | 0 -1 -2 | -2 | 0 | `2 2` |
| `+-+--` | 0 1 0 1 0 -1 | -1 | 1 | `1 2` |
| `-+` | 0 -1 0 | -1 | 0 | `1 1` |
| `++---++++` | 0 1 2 1 0 -1 0 1 2 3 | -1 | 3 | `1 4` |

**Replay se jawab check karna.** Koi bhi jawab haath se check ho sakta hai: kamre me `start` readers rakho aur signs replay karo. Sample register `+-+--` ko `start = 0` ke saath lo: bheed 0, 1, 0, 1, 0 chalti hai, aur phir 5th sign use -1 bana dega. Namumkin, to 0 bahut chhota hai. `start = 1` ke saath: 1, 2, 1, 2, 1, 0. Kabhi negative nahi, to 1 chalta hai, aur dikhi sabse badi value 2 hai. Ye replay theek neeche wala brute force hai. Formula `-low` bas bina try kiye bata deta hai ki kaun sa start pehla hai jo bachta hai: start `s` wala replay theek tab fail hota hai jab koi `change_i` `-s` se neeche ho.

**Ek lalchane wala galat mod: sirf aakhri total use karo.** "Agar aane se zyaada readers gaye, to farak shuru me wahan raha hoga. To `start = max(0, minus - plus)`." Ye sirf shift ka end check karta hai. Ye saare samples pass karta hai: har sample register me sabse neecha point ya to 0 hai ya bilkul end. **Lekin ye galat jawab deta hai!** `-+` par ye `start = 0` kehta hai, lekin tab 1st reader khaali kamre se bahar jaata hai. `--++` par ye phir 0 kehta hai, jabki sahi jawab 2 hai. Aakhri total batata hai ki walk kahan khatm hoti hai, ye nahi ki raaste me kitni gehri gayi.

Ye brackets wali bilkul classic galti hai. `)(` jaisi string me utne hi `(` hain jitne `)`, to final count ka check "balanced" kehta hai, lekin pehla `)` kuch band nahi karta. Sahi bracket check ko har character ke baad depth dekhni padti hai, aur hume bhi.

**Doosra galat mod: start ke bina sabse badi bheed.** Koi `start` sahi nikaalta hai aur phir sabse badi bheed ki tarah akela `high` print karta hai. `--` par ye `2 0` print karta hai, jaise kamra poori shift khaali tha. Bheed `start + change` hai, to sabse badi bheed `start + high` hai.

### Brute force

Har mumkin start try karo, chhote se pehle, aur register replay karo:

```
for start = 0, 1, 2, ...:
    people = start, most = start, ok = true
    for each sign: people = people + 1 or - 1; if people < 0: ok = false, stop; most = max(most, people)
    if ok: print start, most; stop
```

Ye rules ko shabdon ke hisaab se follow karta hai, to saaf sahi hai. Jawab `start` zyaada se zyaada `n` hai (saare signs `-`), to ye `n + 1` starts tak try karta hai, har ek `n` steps tak: lagbhag `n^2` steps, `n = 2 · 10^5` ke liye `4 · 10^10`. Chhote registers check karne ke liye theek, bade ke liye bahut dheema.

### Optimal

1 walk, 3 numbers:

```
cur = 0, low = 0, high = 0
for each sign:
    cur = cur + 1 (for '+') or cur - 1 (for '-')
    if cur < low: low = cur
    if cur > high: high = cur
print -low, -low + high
```

`low` aur `high` 0 se shuru hote hain, jo pehle sign se pehle ka pal ginta hai. Ye ek detail `--` case (shuruaat par sabse badi bheed) aur "kabhi neeche nahi" case (`start = 0`) dono sambhaalti hai. Walk har register O(`n`) aur total O(sum of `n`) hai.

**Ek barabar walk.** `people` aur `start` rakho, dono 0. `+` par `people` me 1 jodo. `-` par, agar `people` 0 hai, to koi khaali kamre se gaya, to `start` me 1 jodo (wo insaan shuru se wahan raha hoga); warna `people` se 1 ghataao. Aakhir me `start` wahi `-low` hai. Ye achcha doosra check hai, aur hamara `brute.py` lambe registers par ise use karta hai.

Ise `--++` par trace karo. 1st `-` kamra khaali paata hai: `start = 1`. 2nd `-` bhi khaali paata hai: `start = 2`. Phir 2 readers aate hain: `people = 2`. Start ka jawab 2 hai, wahi jo badlaav 0, -1, -2, -1, 0 ke saath `-low`. Sabse badi bheed tab `2 + high = 2 + 0 = 2` hai, dopahar ko.

**Kya stack chahiye?** Kai kism ke brackets ke liye, jaise `(`, `[` aur `{`, haan: hume yaad rakhna padta hai ki har khula bracket kis kism ka tha, taaki `([)]` reject ho. Yahan event ki sirf 1 kism hai, aur ginti ke liye har reader baaki har reader jaisa hai. To ek akela counter wo saari jaankari rakhta hai jo stack rakhta: uska size. Stack tabhi uthao jab andar ki cheezein alag hon.

**C++.** `int cur = 0, low = 0, high = 0;` registers wale loop ke andar declare karo. Values `±2 · 10^5` ke andar rehti hain, to `int` kaafi hai. `cin >> n >> s;` se padho aur output 1 `string` me banao.

**Java.** 2 lines `BufferedReader` se padho. `cur`, `low` aur `high` ko registers wale loop ke andar local variables ki tarah declare karo. Agar unhe methods ke beech share karne ke liye `static` fields banate ho, to har register ke liye reset karna padega, aur wo reset bhoolna aasaan hai.

**Python.** String par `for ch in s:`. `low = min(low, cur)` aur `high = max(high, cur)` theek hain; seedha `if` thoda tez hai.

**JavaScript.** Saare tokens padho; register bina spaces ka 1 token hai. Yahan saade numbers kaafi hain.

## Code likho

Type karne se pehle check karo:

- Kya `low` aur `high` 0 se shuru hote hain, pehle sign se pehle ka pal?
- Kya `low` har sign ke baad update hota hai, sirf end par check nahi?
- Kya pehla number `-low` aur doosra `-low + high` hai?
- Kya `cur`, `low` aur `high` har register ke liye reset hote hain?
- Kya har register ki 2 numbers wali theek 1 line hai?

[[code-tabs]]

Saare 5 versions har register par ek baar chalte hain, chalta badlaav aur uski sabse neechi aur sabse oonchi values rakhte hue, sab har register ke liye 0 se shuru. Har register 1 line par `-low` aur `-low + high` print karta hai, aur output ek baar print hota hai.

## Jaancho aur seekho

Chalo sample 1 par Python version dekhte hain.

[[visual:low-dry-run]]

`++-+` me walk 1 aur 2 par naye high record karti hai aur kabhi naya low nahi: `0 2`. `--` me ye -1 aur -2 par naye low record karti hai aur 0 se upar koi naya high nahi: `2 2`. `+-+--` me ye 1 par naya high record karti hai aur phir, aakhri sign par, -1 par naya low: `1 2`.

Edge cases haath se:

- `n = 1`, `+`: `0 1`. `n = 1`, `-`: `1 1`.
- Sirf `-` signs: `n n`, sabse badi bheed shuruaat par.
- Sirf `+` signs: `0 n`.
- Aisa register jo 0 ya upar khatm hota hai lekin beech me neeche jaata hai, jaise `-+` ya `--++`: final-total version yahan fail hota hai.
- Gehra register phir uthla: reset check karta hai.

2 haath se bane tests 2 sabse aam bugs pakadte hain. Pehla register `-+` hai: final-total check `0 0` print karta hai aur sahi jawab `1 1` hai. Doosra khud sample 1 hai, saare 3 registers ke saath 1 input ki tarah: jo version pichhle register ke `low` aur `high` rakhta hai wo `--` ke liye `2 4` print karta hai, kyunki `++-+` ka `high = 2` abhi bhi wahan hai. Submit se pehle dono chalao.

Phir brute force ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests me 10 signs tak ke registers hain, har tarah ke mix ke saath. Hamari walk har seed par brute force se match hui. Final-total version ne dono samples pass kiye aur hamare 33 me se 20 tests par fail hua; hidden tests me aise registers hain jo pehle neeche jaate hain aur wapas upar aate hain.

**Time complexity:** har register O(`n`), total O(sum of `n`).

**Space complexity:** input string ke alaava O(1).

Dilchasp observations:

- **Prefix sums ka minimum mumkin hona tay karta hai.** Chalte total par koi bhi "kabhi 0 se neeche nahi" rule ban jaata hai "sabse neecha prefix plus start kam se kam 0 hai".
- **Khaali prefix ginta hai.** `change_0 = 0` shaamil karne se `low ≤ 0` aur `high ≥ 0` apne aap ho jaate hain, jo "koi dip nahi" aur "start hi peak hai" ko bina special cases sambhaalta hai.
- **1 walk se 2 jawab.** Sabse neecha aur sabse ooncha point ek hi pass se aate hain. Bahut saari "sabse kam start dhoondho" problems, jaise road trip se pehle chahiye fuel ya payments ki list se pehle chahiye paise, theek isi shape ki hain, aur jawab hamesha sabse neeche prefix ka minus hai.
- **Ye bhes badle bracket depth hai.** `+` ko `(` aur `-` ko `)` padho. String balanced bracket string theek tab hai jab `low = 0` aur aakhri badlaav 0 ho, aur uski depth `high` hai.

Aam galtiyan:

- Start tay karne ke liye sirf aakhri total use karna.
- Sabse badi bheed me start jodna bhoolna.
- `high` ko 0 ke bajaay bahut chhote number se shuru karna, jo pehle sign se pehle ka pal kho deta hai.
- Registers ke beech `low` aur `high` reset na karna, jaise unhe `static` fields me rakhna.
- 2 numbers alag lines par print karna.

**Is problem ka jaal: chalta total beech me 0 se neeche jaana.** "Koi khaali kamre se bahar nahi jaata" har pal ka rule hai. Sirf aakhri total check karna `-+` jaisa register chhod deta hai, jo 0 par khatm hota hai lekin pehle sign ke baad -1 tak girta hai. Aisa solution yahan har sample pass karta hai, kyunki samples sirf apne end par neeche jaate hain, aur hidden tests par fail hota hai. Har submit se pehle, jab statement "never" ya "at any moment" kahe, pakka karo ki tumhara code har step ke baad shart check karta hai, aur use aise input par test karo jo pehle neeche jaaye aur wapas aaye, jaise `-+` ya `)(`.

Related problems: is chapter ka `early-exit-reader`, aur stacks chapter ka `bracket-depth-check`, jo stack ke saath 3 kism ke brackets ka balance aur depth check karta hai.

Interview follow-ups:

- **Agar kamre ki capacity `c` ho, aur batana ho ki koi start bheed ko har pal 0 aur `c` ke beech rakhta hai ya nahi?** Start kam se kam `-low` aur zyaada se zyaada `c - high` hona chahiye. Valid start theek tab hai jab `-low ≤ c - high`, yaani jab `high - low ≤ c`.
- **Agar Selvi shift ke end ki bheed `e` bhi jaanti ho?** Tab `start = e - change_n` tay hai, aur register tabhi mumkin hai jab `start ≥ -low`.
- **Agar kuch signs padhne me na aayein, `?` likhe hon, aur har ek `+` ya `-` ho sakta ho?** Start chhota rakhne ke liye sabse neeche point ke liye har `?` ko `+` padho; lekin agar end ki ginti bhi tay hai, to tumhe greedy chunaav chahiye ki kaun se `?` `-` banein, wahi idea jo wildcards wali bracket string theek karne me hai.
- **Agar sawaal ho ki minimum start ke saath kamra pehli baar kab khaali hoga?** `start = -low` ke saath phir chalo aur us pehle sign par ruko jahan bheed 0 ho jaaye.

**Revision card:** bheed = start + chalta badlaav. Sabse neecha aur sabse ooncha badlaav rakho, dono 0 se shuru: `start = -low`, `largest = -low + high`. "Kabhi 0 se neeche nahi" har prefix ka rule hai, to aakhri total kaafi nahi: `-+` ko shuru me 1 reader chahiye. Har register reset.

**Jab rule "never" ya "at any moment" kahe, use har step ke baad check karo: jo total theek khatm hota hai wo bhi beech me 0 se neeche gaya ho sakta hai.**
