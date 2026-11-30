## Samasya

**`n` room bookings hain. Booking `s e` 1 room ko minute `s` se lekar minute `e` tak use me rakhti hai, par wo aakhri minute shaamil nahi. Ek hi minute par use me rooms ki sabse badi ginti dhoondho, aur wo pehla minute jab aisa hota hai.**

```
Input:
4
1 4
2 6
4 7
4 5

Output:
3 4
```

Minutes 0 se 6 par use me rooms `0 1 2 2 3 2 1` hain. Sabse bada 3 hai, minute 4 par: bookings `2 6`, `4 7` aur `4 5`. Booking `1 4` minute 4 par pehle hi khatam ho chuki hai, to wo nahi gini jaati. Hum `3 4` print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki booking kaunse minutes use karti hai, kyunki poori problem isi par tiki hai.

Booking `s e` minutes **`s, s + 1, ..., e - 1`** use karti hai. Ye minute `s` use karti hai. Ye minute `e` **nahi** use karti. Ye ek **half-open interval** hai, `[s, e)` likha jaata hai: square bracket ka matlab "shaamil", gol bracket ka "shaamil nahi". Asli timetable aise hi chalte hain. "10:00 se 11:00" ki class 11:00 par room agli class ke liye khaali chhodti hai. To booking theek `e - s` minutes use karti hai, aur `e - s ≥ 1` kyunki `s < e`.

Minute `t` par use me rooms un bookings ki ginti hai jinke liye **`s ≤ t < e`**. Hume saare minutes me se sabse badi aisi ginti chahiye, aur sabse chhota `t` jahan wo aati hai.

Ab wo details jo output tay karti hain:

- **Back-to-back bookings overlap nahi karti.** `10 20` aur `20 30` kabhi koi minute share nahi karti. Minute 20 par sirf doosri use me hai. Dono ke liye 1 room kaafi hai.
- **Bookings kisi bhi kram me aati hain.** Input start ke hisaab se sorted nahi hai.
- **Tie par pehla minute.** Agar peak kai minutes par aata hai, to hum sabse chhota print karte hain.
- **Jawab kam se kam 1 hai.** Kam se kam 1 booking hai, aur wo kam se kam 1 minute use karti hai.
- **Hum 2 numbers print karte hain:** peak, phir uska pehla minute.

Hal ka dhaancha, hal jaanne se pehle:

```
read the bookings -> rooms in use at every minute -> keep the largest (first on ties) -> print it and its minute
```

> **Note:** Jab bhi problem me intervals hon, sabse pehle poochho "kya end shaamil hai?". Jawab statement ke paas `[s, e]` ya `[s, e)` likh do. Interval problems ke kai galat jawab galat idea nahi hote, bas 1 sire ke baare me galat andaaza hote hain.

### Input ke baare me sawaal

- Kitni bookings? **1 se 5 · 10^4 tak.**
- Minutes kitne bade? **0 se 10^6 tak.** Start 0 ho sakta hai, end 10^6 ho sakta hai.
- Kya booking 0 minute ki ho sakti hai? **Nahi.** `s < e`, to wo kam se kam 1 minute chalti hai.
- Kya bookings sorted hain? **Nahi.** Kisi bhi kram me.
- Kya 2 bookings same ho sakti hain? **Haan.** Tab un minutes me 2 rooms chahiye.

### Output ke baare me sawaal

- Kya jawab hamesha hai? **Haan.** Kisi bhi booking ke minute `s` par kam se kam 1 room use me hai.
- Sabse bada mumkin peak kya? **`n`,** jab har booking ek minute share kare.
- Kya kai output sahi ho sakte hain? **Nahi.** Tie ka niyam minute tay karta hai.

Chhote sawaal, par har ek code badalta hai: array ka size `10^6 + 1`, minus mark ka index, aur tie ke liye comparison.

Ab kaam samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** bookings `1 4`, `2 6`, `4 7`, `4 5` → `3 4`.

**Kyun ye example?** Minute 4 par ek booking khatam hoti hai aur 2 doosri shuru hoti hain. Agar end galat samjha, to wahan 3 ki jagah 4 rooms dikhenge. Isme ek saaf akela peak hai aur sirf 7 minutes, to hum poora draw kar sakte hain.

**Example 2:** bookings `10 20`, `20 30`, `30 40` → `1 10`.

**Kyun ye example?** Ye hand-overs ki ek chain hai. Har booking theek tab khatam hoti hai jab agli shuru hoti hai, to 1 room kaafi hai. Peak 1 minute 10 se 39 tak har minute par aata hai, aur tie ka niyam 10 chunta hai, pehla. Ye minute 0 se shuru bhi nahi hota.

**Example 3:** bookings `0 3`, `1 3`, `5 9`, `6 8` → `2 1`.

**Kyun ye example?** Peak 2 kul 2 alag jagah aata hai: minutes 1 aur 2, aur minutes 6 aur 7. Pehli jagah ka pehla minute, 1, jeetna chahiye.

Chalo Example 1 par minute 0 se shuru karte hain aur haath se ginte hain. Har minute ke liye hum har booking se poochte hain "kya tum abhi room use kar rahi ho?":

- Minute 0: koi booking shuru nahi hui. 0 rooms.
- Minute 1: `1 4`. 1 room.
- Minute 2: `1 4` aur `2 6`. 2 rooms.
- Minute 3: `1 4` aur `2 6`. 2 rooms.
- Minute 4: `2 6`, `4 7`, `4 5`. Booking `1 4` minute 4 use nahi karti. 3 rooms.
- Minute 5: `2 6` aur `4 7`. Booking `4 5` khatam ho chuki hai. 2 rooms.
- Minute 6: `4 7`. 1 room.

Sabse bada 3 hai, pehli baar minute 4 par. Yahi shabdon me brute force hai.

Observations:

- **Ginti sirf kisi start ya end par badalti hai.** 2 aise events ke beech wahi bookings chal rahi hoti hain.
- **To peak hamesha kisi start minute par aata hai.** Ginti sirf start par badh sakti hai. Isliye peak ka pehla minute kisi `s` value me se ek hai.
- **Har booking minutes ke ek block, `s` se `e - 1`, me 1 jodti hai.** Ye range update hai, bilkul fence ke planks paint karne jaisa, bas end half-open niyam se khiska hua.
- **Hume ginti sirf saari bookings pata hone ke baad chahiye.** Beech me koi sawaal nahi poocha jaata, to difference array fit hota hai.

### Brute force

Seedha tareeka har minute ko har booking se check karta hai.

```
T = the largest e
best = 0, at = 0
for t = 0 to T - 1:
    rooms = number of bookings with s <= t < e
    if rooms > best: best = rooms, at = t
print best, at
```

Ye saaf sahi hai: ye har us minute ke rooms nikaalta hai jo koi booking use kar sakti hai, aur `>` tie par pehla minute rakhta hai.

Ye kitna dheema hai? Ye `T = 10^6` tak minutes dekhta hai, aur har ek ke liye saari `n = 5 · 10^4` bookings check karta hai. Ye `10^6 · 5 · 10^4 = 5 · 10^10` checks tak hai. Tez C++ bhi ek second me lagbhag 10^9 simple kadam karta hai, to 1 second ki limit ke liye ye bahut dheema hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

Ek thoda smart brute force bhi hai: sirf start minutes check karo, kyunki peak unme se kisi par hai. Ye `n · n = 2.5 · 10^9` checks hai, phir bhi bahut dheema. Hume har booking se har minute ke baare me poochhna band karna hoga.

> **Note:** "Har point ke liye har interval dekho" wala brute force O(points × intervals) hota hai. Jab dono bade hon, to fix aksar ye hota hai ki har interval ko 2 events me badlo aur events ko ek baar process karo.

### Optimal

Barbaadi ye hai ki 500 000 minutes ki booking se 500 000 baar poocha jaata hai "kya tum chal rahi ho?", aur jawab sirf do baar badalta hai: `s` par aur `e` par. To chalo sirf wo 2 badlaav likhte hain.

Time line par minute 0 se chalo, haath me ek counter `cur` = "abhi use me rooms". Booking `s e` minute `s` par ek room **leti** hai aur minute `e` par use **lauta deti** hai. Minute `e` pehle se khaali hai, to room theek `e` par wapas aata hai:

```
d[s] += 1      // from minute s on, 1 more room in use
d[e] -= 1      // from minute e on, that room is free again
```

Phir 1 walk ginti deta hai:

```
cur = 0
for t = 0 to T - 1:
    cur = cur + d[t]       // cur is now the rooms in use during minute t
```

**Running sum rooms kyun deta hai?** Minute `t` par `d[0] + d[1] + ... + d[t]` har `s ≤ t` wali booking ke liye +1 jodta hai aur har `e ≤ t` wali booking ke liye -1. Jo bachta hai wo `s ≤ t` aur `e > t` wali bookings hain, yaani `s ≤ t < e`. Yahi theek wo bookings hain jo minute `t` use karti hain.

Ise fence paint karne se milao, jahan range `l r` me plank `r` shaamil hai. Wahan minus mark `r + 1` par jaata hai, pehla bina paint wala plank. Yahan pehla bina use wala minute khud `e` hai. **Niyam dono problems me same hai: minus mark range ke bahar ke pehle element par jaata hai.** Sirf input ka matlab alag hai. Half-open input `[s, e)` ke saath wo element `e` hai.

`d` ka size: `e` 10^6 ho sakta hai, to `d` ko box `0` se `10^6` tak chahiye, yaani **`10^6 + 1` box**. Hamare references `T + 1` box use karte hain, jahan `T` input ka sabse bada `e` hai. Walk minutes `0` se `T - 1` tak chalta hai, kyunki koi booking minute `T` ya uske baad use nahi karti.

Peak aur uska pehla minute usi walk se aate hain:

```
if cur > best: best = cur, at = t
```

`best` ko 0 se shuru karna yahan safe hai, kai "maximum" problems ke ulat, kyunki ginti kabhi negative nahi hoti aur asli peak kam se kam 1 hai. To 0 se upar ki pehli asli ginti use hamesha badal deti hai.

Chalo Example 1 chalaate hain. Bookings likhti hain:

- `1 4`: `d[1] += 1`, `d[4] -= 1`.
- `2 6`: `d[2] += 1`, `d[6] -= 1`.
- `4 7`: `d[4] += 1`, `d[7] -= 1`.
- `4 5`: `d[4] += 1`, `d[5] -= 1`.

```
t:     0  1  2  3  4   5   6   7
d[t]:  0  1  1  0  1  -1  -1  -1
cur:   0  1  2  2  3   2   1
```

`d[4]` dekho: `1 4` se -1 aur do baar +1, `4 7` aur `4 5` se, to wo +1 hai. Ek room wapas aata hai aur usi minute 2 liye jaate hain, to ginti 2 se 3 hoti hai. Best minute 1 (1 tak), minute 2 (2 tak) aur minute 4 (3 tak) par badhta hai. Hum `3 4` print karte hain.

Example 2 tie ka niyam dikhata hai. Marks hain `d[10] = +1`, `d[20] = -1 + 1 = 0`, `d[30] = -1 + 1 = 0`, `d[40] = -1`. Running sum minute 10 se 39 tak har minute par 1 hai. Best minute 10 par 1 banta hai. Har baad ke minute ki ginti same hai, **badi** nahi, to `at` 10 par rehta hai.

**Ye sahi kyun hai?** Minute 0 se `T - 1` tak har minute `t` ke liye running sum theek `s ≤ t < e` wali bookings ki ginti hai, jaise upar dikhaya. Koi booking `T` ya uske baad ka minute use nahi karti, to peak inhi minutes me hai. Walk inhe badhte kram me dekhta hai, aur `best` sirf strictly badi ginti se badalta hai, to ant me `best` peak hai aur `at` wo pehla minute jahan wo aata hai.

Ab lalchaane wale galat raaste.

Pehla hai `e` ko booking ka hissa maanna aur `d[e + 1] -= 1` likhna. Fence problem ke liye yahi bilkul sahi hai, to ise saath le aana aasan hai. Example 1 par ye booking `1 4` ko minute 4 par bhi gin deta hai, aur program `4 4` print karta hai. **Lekin ye galat jawab hai!** Example 2 par ye aur saaf hai: minute 20 par `10 20` abhi bhi gini jaati hai aur `20 30` shuru ho chuki hai, to ye 2 rooms dekhta hai aur `2 20` print karta hai, jabki poore din ke liye 1 room kaafi hai. Seekh: `r + 1` ka "+1" trick ka pakka hissa nahi hai. Wo "bahar ke pehle element" se aata hai, aur use input ke likhne ke tareeke se nikaalna padta hai.

Doosra galat raasta hai `>` ki jagah `>=`. Ye wahi peak dhoondhta hai, to bekhatra lagta hai. Example 2 par ye `1 39` print karta hai, 1 room wala aakhri minute, aur Example 3 par `2 7`. Statement pehla minute maangta hai. Jab problem me tie ka niyam ho, to comparison operator jawab ka hissa hai.

Teesra galat raasta hai starts ko sort karke ginna ki ab tak kitni bookings shuru hui. Sort karna aage badhne jaisa lagta hai, aur ginti har start par badhti bhi hai. Par kuch kabhi neeche nahi aata. Ginti aakhri start par `n` tak pahunchti hai, aur program `n` aur wo minute print karta hai: Example 1 par `4 4`, Example 2 par `3 30`. Jo booking khatam ho gayi, use apna room lautana hoga. Wahi `e` par -1 hai, aur use chhoda nahi ja sakta.

> **Note:** Agar array ki jagah events sort karo, to ends aur starts saath sort karo, aur ek hi minute par pehle ends sambhalo. Ye half-open niyam sort order ke roop me likha hua hai. Difference array me ye muft milta hai, kyunki ek hi minute par `d[e] -= 1` aur `d[s] += 1` bas jud jaate hain.

**C++: time line par difference array.**

```cpp
vector<int> d(T + 1, 0);
for (int j = 0; j < n; j++) {
    d[bs[j]] += 1;
    d[be[j]] -= 1;
}
int cur = 0, best = 0, at = 0;
for (int t = 0; t < T; t++) {
    cur += d[t];
    if (cur > best) { best = cur; at = t; }
}
cout << best << " " << at << "\n";
```

Yahan `bs` aur `be` starts aur ends rakhte hain, jo ek pehle pass me padhe jaate hain jo `T`, sabse bada end, bhi dhoondhta hai.

**Java: wahi `int[]` ke saath.**

```java
int[] d = new int[T + 1];
for (int j = 0; j < n; j++) {
    d[bs[j]] += 1;
    d[be[j]] -= 1;
}
int cur = 0, best = 0, at = 0;
for (int t = 0; t < T; t++) {
    cur += d[t];
    if (cur > best) { best = cur; at = t; }
}
System.out.println(best + " " + at);
```

Ginti kabhi `n = 5 · 10^4` se aage nahi jaati aur minutes kabhi 10^6 se aage nahi jaate, to `int` har jagah safe hai. Tum `T` dhoondhna chhod kar `d` ko seedhe size `10^6 + 1` ka bhi bana sakte ho; 10^6 minutes ka walk phir bhi tez hai.

## Code likho

Agar example aur 2 marks saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya minus mark `e` par hai, `e + 1` par nahi, kyunki minute `e` pehle se khaali hai?
- Kya `d` me `e = T` ke liye box hai, yaani `T + 1` box?
- Kya walk compare karne se pehle `d[t]` jodta hai?
- Kya comparison `>` hai, taaki tie par pehla minute rahe?
- Kya walk minute 0 se shuru hota hai, kyunki booking wahan shuru ho sakti hai?

[[code-tabs]]

Saare 5 programs bookings padhte hain, har booking ke 2 marks likhte hain, phir running sum ke saath minutes par ek baar chalte hain aur sabse badi ginti ka pehla minute rakhte hain. Java input `In` reader se padhta hai, kyunki `Scanner` se 10^5 numbers dheeme honge. JavaScript `Int32Array` use karta hai, jo 0 se bhara shuru hota hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise 4 bookings 8 marks banti hain, aur marks rooms ki ginti.

[[visual:rooms-dry-run]]

Har booking `d` ke sirf 2 box badalti hai. Walk unhe ginti `0 1 2 2 3 2 1` me badalta hai. Best 3 baar badhta hai, aur aakhri baar minute 4 par, 3 rooms ke saath.

**Time complexity:** O(n + T), jahan `T ≤ 10^6` sabse bada end hai. Marks likhna O(n) hai, aur walk O(T). Ye lagbhag 10^6 kadam hain, brute force ke 5 · 10^10 ke saamne.

**Space complexity:** O(n + T): `d` ke liye `T + 1` box, aur `T` dhoondhte waqt bookings khud.

Dilchasp observations:

- **Wahi trick closed aur half-open dono ranges ke liye chalti hai.** Sirf minus mark ki jagah khiskti hai: `[l, r]` ke liye `r + 1`, `[s, e)` ke liye `e`. Dono "bahar ka pehla element" hain.
- **Peak hamesha kisi start par shuru hota hai.** Ginti sirf starts par badhti hai, to peak ka pehla minute koi `s` hai.
- **Peak hi wo rooms ki ginti hai jo chahiye.** `best` rooms ke saath tum har booking hamesha rakh sakte ho, har nayi booking ko koi bhi khaali room dekar. Isiliye manager ka sawaal aur hamara sawaal ek hi hain.
- **Maximum ko 0 se shuru karna yahan theek hai,** kyunki ginti kabhi negative nahi hoti aur asli peak kam se kam 1 hai.

Humne kaise test kiya:

- Brute force, jo har minute par bookings ginta hai, ne har chhota test check kiya.
- Kai parallel lanes me back-to-back bookings ki chains `d[e + 1]` pakadti hain.
- Jin tests me peak ka plateau lamba hai, ya do baar aata hai, wo `>=` pakadte hain.
- Lagbhag har test me khatam hone wali bookings hain, jo sirf starts ginna pakadti hain.
- Minute 0 par shuru, minute 10^6 par khatam, ya sab same bookings time line ke dono sire aur sabse bada peak `n` check karti hain.
- Bina kram ki di gayi bookings check karti hain ki kuch bhi sorting par nirbhar nahi.

Aam galtiyan:

- End ko shaamil maan kar `d[e + 1] -= 1` likhna.
- `>=` use karke peak ka aakhri minute print karna.
- Sirf starts ginna, taaki ginti kabhi neeche na aaye.
- `d` ko sirf `10^6` box lamba banana, taaki `e = 10^6` ant se aage likhe.
- Minute 1 se chalna aur minute 0 ka peak chhod dena.

Is chapter ke related problems: `paint-the-fence-layers` (closed ranges par wahi marks, ant me ginti ke saath), `bus-route-boarding` (passengers se weighted marks), `festival-lights-on` (phir time line par ranges), aur `remove-one-booking-max-free` (phir bookings, jahan tum unme se 1 cancel kar sakte ho).

Interview follow-ups:

- **Agar minutes 10^18 tak jaayen?** Itna bada array namumkin hai. Har booking ke 2 events banao, `(s, +1)` aur `(e, -1)`, unhe sort karo jahan ek hi minute par ends starts se pehle aayen, aur sweep karo. Ye O(n log n) hai.
- **Agar ye bhi batana ho ki har booking ko kaunsa room mile?** Bookings ko start se sort karo, aur khaali rooms ko "kis minute se khaali" ke min-heap me rakho; har booking ko koi bhi room do jo uske start par khaali ho. Use hue rooms ki ginti hamare peak ke barabar hai.
- **Agar har booking ko `c` rooms chahiye?** `d[s] += c` aur `d[e] -= c` likho. Agar `c` bada ho sakta hai, to 64-bit ginti use karo.
- **Agar sawaal un minutes ki kul ginti ho jab kam se kam 1 room use me hai?** Wahi running sum chalao aur wo minutes gino jahan `cur > 0` hai.
- **Agar bookings ek-ek karke aayen aur manager har ek ke baad peak poochhe?** Difference array ab ant tak ruk nahi sakta. Uske liye range add aur range maximum wala segment tree chahiye, course me aage.

**Revision card:** half-open `[s, e)`: `d[s] += 1`, `d[e] -= 1`; `t = 0..T - 1` par `cur += d[t]` ke saath chalo; `best` ko sirf `cur > best` par badlo. O(n + T).

**2 marks likhne se pehle tay karo ki range asal me kahan khatam hoti hai: minus mark bahar ke pehle element par jaata hai, jo half-open time ke liye khud `e` hai aur closed ranges ke liye `r + 1`.**
