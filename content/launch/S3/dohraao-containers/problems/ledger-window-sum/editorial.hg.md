## Samasya

**Ek screen ledger ki zyada se zyada aakhri `k` entries dikhati hai. `pay x` ek entry jodta hai (aur agar screen par ab `k` se zyada hon to sabse purani gira deta hai), `undo` screen ki sabse nayi entry hatata hai, aur `total` screen ki entries ka sum print karta hai.**

```
Input:
10 3
pay 5
pay 8
total
pay 2
pay 10
total
undo
total
pay 4
total

Output:
13
20
10
14
```

`k = 3` ke saath screen 5 aur 8 dikhati hai, to 1st total 13 hai. Phir 2 aur 10 aate hain. Ab 4 entries ho jaatin, to sabse purani, 5, gir jaati hai: screen 8, 2, 10 dikhati hai aur total 20 hai. `undo` sabse nayi entry, 10, hatata hai, aur total 10 hai. `pay 4` se 8, 2, 4 bante hain, aur aakhri total 14 hai.

## Samasya samjho

Ye ek revision problem hai, isliye statement kisi container ka naam nahi leta. Chalo ise dheere padhte hain aur likhte hain ki screen ko kya karna hai.

Statement ko tod kar dekho:

- **Screen entries ko usi order me rakhti hai jisme wo pay hui.** Sabse purani 1 sire par hai, sabse nayi doosre par.
- **`pay x` naye sire par jodta hai.** Agar tab screen par `k + 1` entries hon, to sabse purani gir jaati hai. To kisi bhi `pay` ke baad screen par zyada se zyada `k` entries hoti hain.
- **Giri hui entry hamesha ke liye gayi.** Use kuch bhi wapas nahi laata, `undo` bhi nahi.
- **`undo` naye sire se hatata hai.** Ye screen par abhi bachi sabse nayi entry hatata hai. Khaali screen par ye kuch nahi karta.
- **`total` screen ki entries ka sum print karta hai.** Khaali screen 0 deti hai.

Hal pata nahi, par dhaancha pata hai:

```
read q and k -> for each line: add at the back (maybe drop the front), remove the back, or print the sum
```

> **Note:** 1 amount zyada se zyada 10^9 hai, jo 32-bit `int` me aa jaata hai. Par screen par 2 · 10^5 tak amounts ho sakte hain, to sum 2 · 10^5 · 10^9 = 2 · 10^14 tak pahunch sakta hai. 10^9 ki sirf 3 entries bhi 3 · 10^9 banati hain, jo 2147483647 se zyada hai. Sum C++ me `long long` aur Java me `long` hona chahiye.

### Input ke sawaal

- Kitni lines? **1 se 2 · 10^5 tak**, aur unme se kam se kam 1 `total` hai.
- `k` kitna bada? **1 se 2 · 10^5 tak.** Ye `pay` lines ki ginti se bada ho sakta hai; tab kabhi kuch nahi girta.
- Amount kitna bada? **1 se 10^9 tak.**

### Output ke sawaal

- Kitni lines? **Har `total` ki 1**, order me.
- Agar screen khaali ho? **0 print karo.**

Ab kaam pata hai. Chalo tool chunte hain aur hal dhoondhte hain.

## Hal tak pahuncho

**Kaunsa tool, aur kyun.** Operations likho: naye sire par jodo, purane sire se hatao (drop), aur naye sire se hatao (undo). Phir sum. Chalo 3 containers parakhte hain.

- **Ek queue (C++ `queue`, Java `Queue` `offer`/`poll` ke saath).** Peeche jodo, aage se hatao: ye bilkul sliding window hai. Par queue peeche se hata nahi sakti, to `undo` namumkin hai. Rejected.
- **Ek stack (C++ `stack`, Java `ArrayDeque` `push`/`pop` ke saath).** Ek hi sire par jodo aur hatao: ye bilkul `undo` hai. Par stack neeche wali sabse purani entry nahi gira sakta. Rejected.
- **Ek deque (C++ `deque`, Java `ArrayDeque` `addLast`, `pollFirst` aur `pollLast` ke saath).** Ye dono siron par O(1) me jodta aur hatata hai. Aage sabse purani entry hai, aur peeche sabse nayi. Hamein jo bhi operation chahiye wo yahan hai.

Deque jeetta hai: ye problem ek saath queue bhi hai aur stack bhi.

Sum ke liye hamare paas 2 raaste hain. Hum har `total` par screen ko jod sakte hain, jo har baar O(k) hai. Ya hum ek **running sum** rakh sakte hain: entry aane par `x` jodo, entry girne ya undo hone par uski value ghatao. Tab `total` O(1) hai. Is problem ki poori speed running sum me hai.

> **Note:** Jab bhi entries dono siron se nikalein, deque sahi jawab hai. 2 sawaal poochho: "cheezein kis sire se aati hain?" aur "kin siron se jaati hain?". 1 sire se andar, doosre se bahar matlab queue. 1 hi sire se andar aur bahar matlab stack. 1 sire se andar, dono siron se bahar matlab deque.

Chalo kuch chhote cases haath se hal karte hain aur dekhte hain hamare haath kya karte hain.

**Example 1:** `k = 3` aur upar ki 10 lines → `13 20 10 14`.

**Kyun ye example?** Isme ek `pay` hai jo screen ko `k` se aage le jaata hai, to sabse purani entry ko theek sahi pal par girna hai. Isme drop ke baad ek `undo` hai, jise sabse nayi entry, 10, hatani hai aur giri hui 5 ko wapas nahi laana. Aur `undo` ke baad aakhri `pay` kuch nahi girata, kyunki screen me phir jagah thi.

**Example 2:** `k = 3`, 1000000000 ke 3 pays, `total`, phir `pay 999999999` aur `total` → `3000000000 2999999999`.

**Kyun ye example?** Sum sirf 3 entries ke baad 2^31 paar kar jaata hai. `int` sum wala program yahan negative number print karta hai. 4th pay sabse purana 10^9 girata bhi hai aur 999999999 jodta hai, to running sum ko theek 1 kam hona chahiye.

**Example 3:** `k = 2`, khaali screen par `undo` aur `total`, 4, 6 aur 9 ke pays, `undo`, `total`, phir 2 aur `undo` lines aur ek `total` → `0 6 0`.

**Kyun ye example?** Ye ek aise `undo` se shuru hota hai jiske paas hatane ko kuch nahi. Jab 9 aata hai, 4 gir jaata hai. 1st `undo` 9 hatata hai, aur screen sirf 6 dikhati hai: gira hua 4 wapas nahi aata. Phir 2 aur `undo` lines screen khaali karti hain, aur unme se 2nd ke paas hatane ko kuch nahi bachta.

Hamare haathon ne kya kiya? Humne entries ek row me rakhin, sabse purani left par. `pay` ne right par likha aur, agar row bahut lambi thi, to sabse left wali entry kaat di. `undo` ne sabse right wali entry kaat di. `total` ke liye humne poori row dobara nahi jodi; humne bas total ko un 1 ya 2 numbers se badla jo aaye ya gaye.

Observations:

- Nayi entries hamesha right par aati hain. Entries left se (drop) aur right se (undo) jaati hain.
- `pay` ke baad screen par `min(k, entries)` entries hoti hain: pehle push karo, phir size `k + 1` ho to drop karo.
- Total sirf aane aur jaane wali values se badalta hai, to hum use har line par O(1) me up to date rakh sakte hain.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hamein pakka bharosa ho. Screen ko ek list ki tarah rakho. Har badlaav list par karo, aur har `total` ke liye poori list jodo.

```
for each line:
    pay x:  append x; if the list has more than k entries, remove the first one
    undo:   if the list is not empty, remove the last one
    total:  print the sum of the whole list
```

Ye saaf sahi hai. Par ek `total` O(k) leta hai. Screen par `k = 8 · 10^4` entries aur 8 · 10^4 `total` lines ke saath ye 6.4 · 10^9 additions hai. C++ me bhi isme kai seconds lagte hain, to ise time limit milti hai. Brute ko hum chhote tests par asli solution jaanchne ke liye rakhte hain.

### Optimal

Screen ki entries ka ek deque aur ek 64-bit running sum:

- `pay x`: `push_back(x)`, `sum += x`. Phir, agar size ab `k` se bada hai, `sum -= front()` aur `pop_front()`.
- `undo`: agar deque khaali nahi, `sum -= back()` aur `pop_back()`.
- `total`: `sum` print karo.

Har line O(1) hai.

1 drop hamesha kaafi kyun hai? Ek `pay` se pehle screen par zyada se zyada `k` entries hoti hain: har pichhla `pay` zyada se zyada `k` par khatam hua, aur `undo` screen ko sirf chhota karta hai. Push zyada se zyada `k + 1` banata hai, to 1 drop use wapas zyada se zyada `k` par le aata hai. Isiliye reference `if` use karta hai, loop nahi. Rule "lines ke beech zyada se zyada `k` entries" har line ke baad sach hai, aur har line use sach rakhti hai.

Ab 3 lalchaane wale galat raaste.

**Galat raasta 1: `int` sum.** `int sum = 0;` likhna natural hai, kyunki har amount `int` me aa jaata hai. Example 2 ko iske saath chalao. 10^9 ke 3 pays ke baad asli sum 3000000000 hai. 32-bit `int` me ye ghoom kar `3000000000 − 4294967296 = −1294967296` ban jaata hai. **Lekin ye galat jawab deta hai!** Program us dukaan ka negative balance print karta hai jisne sirf paise liye. Fix hai C++ me `long long sum` aur Java me `long sum`. C++ me deque khud `int` values rakh sakta hai; sirf sum chauda hona chahiye.

> **Note:** "Har value `int` me aati hai" kai values ke sum ke baare me kuch nahi kehta. Type chunne se pehle guna karo: sabse badi value guna sabse badi ginti. Yahan 10^9 · 2 · 10^5 = 2 · 10^14, jise 64 bits chahiye. JavaScript numbers 2^53 ≈ 9 · 10^15 tak exact hain, to wahan plain number theek hai.

**Galat raasta 2: push se pehle drop, galat check ke saath.** Kuch log pehle drop aur baad me push karte hain. Ye chal sakta hai, par sirf push se pehle `if (size() == k)` check ke saath. Ek aam chook hai push-first version wala check, `if (size() > k)`, rakh kar use push se pehle le aana. Tab screen par theek `k` hone par check false hota hai, kuch nahi girta, aur push `k + 1` bana deta hai. Example 1 chalao: 5, 8, 2 aur 10 ke pays ke baad screen 5, 8, 2, 10 dikhati hai aur total 20 ki jagah 25 hai. Sabse simple safe order wahi hai jo reference me hai: **pehle push karo, phir size `k` se bada ho to drop karo.** Us pal size zyada se zyada `k + 1` ho sakta hai, to 1 drop kaafi hai.

**Galat raasta 3: har `total` ke liye window dobara jodna.** Ye brute force hai. Ye sahi numbers deta hai, aur efficient bhi lagta hai, kyunki screen "sirf" `k` entries lambi hai. Par `k` saari lines ka lagbhag aadha ho sakta hai, aur baaki aadhi sab `total` ho sakti hain. Jaise humne gina, ye arabon additions hain. Running sum har `total` ko 1 print bana deta hai.

Chalo plan ko Example 3 par haath se jaanchte hain, `k = 2` ke saath. `undo`: deque khaali hai, kuch nahi hota. `total`: 0. `pay 4`: deque 4, sum 4. `pay 6`: deque 4 6, sum 10. `pay 9`: deque 4 6 9, sum 19; size 3 2 se bada hai, to 4 girao: deque 6 9, sum 15. `undo`: 9 hatao, deque 6, sum 6. `total`: 6. `undo`: 6 hatao, deque khaali, sum 0. `undo`: kuch nahi. `total`: 0. Ye `0 6 0` se milta hai.

**Python: chalte head wali list.** Python reference har entry ek list `book` me rakhta hai aur screen par abhi bachi sabse purani entry ka index `head`. Screen `book[head:]` hai. Drop `head` ko 1 right khisakata hai, aur `undo` list ka end pop karta hai. Kyunki giri hui entry kabhi wapas nahi aati, `head` sirf right jaata hai, aur ye list bilkul deque ki tarah chalti hai. (`append`, `popleft` aur `pop` ke saath `collections.deque` bhi utna hi achha chalta hai.) Python integers kabhi overflow nahi hote.

**C aur JavaScript.** Wahi idea: ek array, ek `head` index aur ek `tail` index, aur C me `long long` me sum ya JavaScript me plain number.

## Code likho

Plan saaf hai to code chhota hai. Pehle sanity checks:

- Kya sum 64-bit type hai: C++ me `long long`, Java me `long`?
- Kya `pay` pehle push karta hai aur phir size `k` se bada ho to front girata hai?
- Kya `undo` khaali screen par kuch nahi karta, aur giri hui entry kabhi wapas nahi laata?
- Kya deque ka har badlaav sum ko usi value se badalta hai?
- Kya khaali screen ke liye 0 print hota hai?

[[code-tabs]]

C++ aur Java code ka loop same hai: command padho, phir push aur shayad drop, peeche se pop, ya print. C++ me screen ek `deque<long long>` hai aur sum ek `long long`. Java me screen ek `ArrayDeque<Long>` hai, pay ke liye `addLast`, drop ke liye `pollFirst` aur undo ke liye `pollLast` ke saath, aur sum ek `long` hai. Dono output 1 string me banakar ek baar print karte hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur screen aur sum ko dekhte hain.

[[visual:ledger-dry-run]]

5 aur 8 ke pays sum ko 13 tak le jaate hain, aur 1st total use print karta hai. 2 ka pay 15 banata hai. 10 ka pay ek pal ke liye 4 entries aur 25 ka sum banata hai; phir sabse purani, 5, gir jaati hai aur sum 20 hai, jise 2nd total print karta hai. `undo` peeche se 10 hatata hai, aur sum 10 hai. 4 ka pay bina drop ke fit ho jaata hai, aur aakhri total 14 print karta hai.

**Time complexity:** O(q). Har line O(1) kaam karti hai: zyada se zyada 1 push, 1 pop aur sum ke 2 badlaav.

**Space complexity:** screen ki entries ke liye O(min(k, q)). (Python, C aur JavaScript versions har pay hui entry rakhte hain, jo O(q) hai.)

Dilchasp baatein:

- **Dono sire hilte hain, to deque use karo.** Queue undo nahi kar sakti, aur stack sabse purani entry nahi gira sakta.
- **Sum rakho, dobara mat nikaalo.** Window ka har badlaav 1 addition ya 1 subtraction hai.
- **Chhoti values, bade sums.** Sum ka type sabse badi value guna sabse badi ginti tay karti hai, 1 value ka type nahi.

Humne kaise test kiya:

- Brute force, jo har total ke liye poori screen jodta hai, ne saare chhote tests jaanche.
- 10^9 ke paas amounts wale tests sum ko 3 entries ke baad 2^31 paar karwate hain, jo `int` sum pakadta hai.
- Chhote `k` aur bahut pays wale tests entries ko lagaatar girwaate hain, jo `k + 1` entries rakhne wali screen pakadta hai.
- Bahut `undo` lines wale tests, kuch khaali screen par aur kuch drop ke theek baad, jaanchte hain ki giri hui entries kabhi wapas nahi aatin.
- `k = 8 · 10^4` pays ke baad 8 · 10^4 totals wala test har total ke liye window dobara jodna pakadta hai.

Aam galtiyan:

- `int` sum jab total 2 · 10^14 tak ja sakta hai.
- `size() > k` check ke saath push se pehle drop karna, jo `k + 1` entries rakhta hai.
- Queue use karna aur phir undo ka koi raasta na milna, ya stack aur drop ka koi raasta na milna.
- Har total ke liye sum dobara nikaalna.
- Entry girne ya undo hone par sum se ghatana bhool jaana.
- Khaali deque par `pop_back` se khaali screen par `undo` ko crash hone dena.

Is chapter ke related problems: `parcel-counter-mix` (ek aur revision problem jahan operations queue, stack aur deque ke beech faisla karte hain) aur `plate-stack-max` (ek aur problem jahan ek value ko dobara nikaalne ki jagah items aane jaane ke saath up to date rakha jaata hai).

Interview follow-ups:

- **Agar `undo` ko wo entry wapas laani ho jo undo hue pay ki wajah se giri thi?** Tab giri hui entries hamesha ke liye nahi gayin. Har entry ek list me rakho aur window ko 2 indices ki tarah, aur undo right index ko left khisakata hai aur, agar us pay ke liye left index khiska tha, to use wapas le aata hai.
- **Agar `total` ko sum ki jagah screen ki sabse badi entry print karni ho?** Maximum ke liye running sum kaam nahi karta. Window ke saath candidates ka monotonic deque use karo, ya multiset.
- **Agar window "aakhri `k` entries" ki jagah "aakhri `k` minutes" ho?** Har entry ke saath time rakho aur jab tak sabse purana time bahut purana ho, aage se girao. Deque aur running sum wahi rehte hain.
- **Agar amounts refunds ke liye negative ho sakein?** Kuch nahi badalta: running sum ab bhi jodta aur ghatata hai, aur 64 bits ab bhi sab rakh lete hain.

**Revision card:** aakhri `k` entries ki window, aage se drops aur peeche se undos ke saath: ek deque (`deque`, `ArrayDeque`) aur ek 64-bit running sum. `pay`: peeche push, jodo, phir size `k` se bada ho to aage se pop aur ghatao. `undo`: khaali na ho to peeche se pop aur ghatao. `total`: sum O(1) me print karo. Jaal: `int` sum, `> k` ke saath push se pehle drop, aur har total ke liye window dobara jodna.

**Window ko deque me aur sum ko uske bagal me rakho: har badlaav 1 push ya 1 pop aur 1 addition ya 1 subtraction hai, aur kuch bhi do baar jodne ki zaroorat nahi padti.**
