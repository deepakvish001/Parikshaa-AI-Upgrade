## Samasya

**Shakti Steel Works ka bijli meter bahut bade numbers dikhata hai. Supervisor shift ki shuruaat aur end par reading likhti hai. Har reading 10^13 tak ho sakti hai. Dono readings 2 line me, labels `Start: ` aur `End: ` ke baad chhapo.**

```text
Input:   2984650731 2984659900
Output:  Start: 2984650731
         End: 2984659900
```

Chhapna aasaan hai. Asli seekh box ki hai: ye numbers `int` me nahi samaate.

## Samasya samjho

Pehli nazar me ye sirf output ka sawaal lagta hai. 2 number padho, 2 number chhapo. Jaal constraints me chhupa hai, aur isi wajah se hum code likhne se pehle constraints padhte hain.

> **Note:** Type chunne se pehle hamesha dekho ki variable sabse badi kaunsi value rakh sakta hai. Type solution ka hissa hai, baad me theek karne wali chhoti cheez nahi.

**Input.** Ek line me 2 whole numbers, `start` aur `end`. Starter ne unhe pehle hi padh liya hai.

- Reading kitni chhoti ho sakti hai? **1.**
- Kitni badi? **10^13**, yaani 10000000000000 (1 aur 13 zero).
- Kya `start` aur `end` barabar ho sakte hain? **Haan.** Agar furnace band the, to meter nahi hila.
- Kya `end` kabhi `start` se chhota hota hai? **Nahi.** Meter sirf aage ginta hai.

**Output.** 2 line:

1. `Start: ` (shabd, colon, ek space), phir `start`.
2. `End: ` (shabd, colon, ek space), phir `end`.

Numbers seedhe digits me chhapo: na comma, na aage ke zero, na decimal point.

**Process.** Har reading ko kaafi bade box me rakho, phir chhapo.

```text
READ start, end           (already done by the starter, in 64-bit boxes)
PRINT "Start: " + start
PRINT "End: " + end
```

Ab zaroori sawaal: kaunsa box kaafi bada hai?

## Hal tak pahuncho

Lesson se limits yaad karo. Sabse bada `int` 2^31 − 1 = 2147483647 hai, lagbhag 2·10^9. Sabse bada `long long` (C++) ya `long` (Java) lagbhag 9·10^18 hai.

Humari readings 10^13 tak jaati hain. Ye `int` ki capacity se lagbhag 5000 guna zyada hai. To `int` bahar, aur `long long` / `long` sahi box hai. Ye 10^13 ko aaraam se rakh leta hai.

**Udaharan 1:** `2984650731 2984659900` → `Start: 2984650731`, `End: 2984659900`

Kyun ye example? Ye sample hai. Dono readings 3·10^9 se thodi kam hain, yaani `int` limit ke paar. `int` wala program yahin fail hota hai.

**Udaharan 2:** `15 230` → `Start: 15`, `End: 230`

Kyun ye example? Chhoti readings har type me samaati hain. `int` wala program ise pass kar leta hai, isliye ek chhota test type ke baare me kuch nahi batata.

**Udaharan 3:** `2147483647 2147483648` → `Start: 2147483647`, `End: 2147483648`

Kyun ye example? Start sabse bada `int` hai aur abhi bhi samaata hai. End bas 1 zyada hai aur nahi samaata. Ye box ka bilkul kinara hai.

**Udaharan 4:** `1 10000000000000` → `Start: 1`, `End: 10000000000000`

Kyun ye example? Isme sabse chhoti aur sabse badi allowed value ek saath hain. Doosre number me 14 digits hain.

**Observations.**

- Kuch bhi calculate nahi hota. Jo bhi digit hum chhapte hain, input se aata hai.
- Labels ke alawa galti ka ek hi raasta hai: reading ko bahut chhote box me rakhna.
- Box chhota ho to alag languages alag tarah fail hoti hain. Ye neeche galat raaste me dekhenge.

### Brute force

Sabse seedha idea numbers se bilkul bachta hai. Reading bas digit characters ki ek line hai. Un characters ko ek-ek karke text box me copy karo aur text chhapo.

```text
start_text ← ""
FOR each character c in the first word: add c to start_text
end_text ← ""
FOR each character c in the second word: add c to end_text
PRINT "Start: " + start_text
PRINT "End: " + end_text
```

Ye kisi bhi lambai ke liye sahi hai, kyunki yahan text ki koi size limit nahi. Par ye har digit haath se chalta hai. Aur zaroori baat, ye type ke sawaal se bach nikalta hai. Agle chapters me tum in readings ko jodoge aur guna karoge, aur text ye nahi kar sakta. Tumhe asli number box chahiye.

### Optimal

Dono readings `long long` (C++ aur C) ya `long` (Java) me rakho, aur chhapo. Python me `int` jitna chahiye utna bada ho jaata hai, isliye koi limit ki chinta nahi. JavaScript me `Number` lagbhag 9·10^15 tak exact hai, aur 10^13 usse kaafi neeche hai.

```text
start, end : 64-bit whole numbers
PRINT "Start: " + start
PRINT "End: " + end
```

**Ek galat raasta.** Beginner `int start, end;` likhta hai kyunki "reading ek whole number hai". Sample ke saath dekho kya hota hai:

- **Java:** `nextInt` andar `Integer.parseInt("2984650731")` chalata hai. Number nahi samaata, to Java exception throw karta hai aur program ruk jaata hai. Judge kehta hai **Runtime Error**.
- **C++:** `cin >> start` ko `int` ke liye bahut bada number dikhta hai. Wo chupchaap haar maan leta hai: `start` 2147483647 ban jaata hai, aur `end` padha hi nahi jaata. Program galat numbers chhapta hai aur judge kehta hai **Wrong Answer**.

**Seekh: type constraints ki sabse badi value me fit hona chahiye, sirf us sample ki value me nahi jo tum dekh rahe ho.**

**Ek aur galat raasta.** C me box `long long` hai par print `%d` se hota hai, jaise `printf("%d", start)`. `%d` sirf `int` ke liye hai, isliye number galat aata hai. `long long` ko `%lld` chahiye, `scanf` aur `printf` dono me.

> **Note:** Java me code me type kiya bada number bhi dhyaan maangta hai: aakhir me `L` ke saath `10000000000000L`. Yahan hum numbers input se padhte hain, isliye `L` nahi chahiye, par `nextLong` chahiye.

## Code likho

Submit se pehle ye check karo:

- Kya dono box `long long` (C++ aur C) ya `long` (Java) hain, bina kisi `int` me copy kiye?
- C me, kya maine `scanf` aur `printf` dono me `%lld` use kiya?
- Kya line 1 `Start: ` se aur line 2 `End: ` se shuru hoti hai, har colon ke baad ek space ke saath?
- Kya maine numbers bilkul sahi chhape, bina comma ya extra text?

[[code-tabs]]

> **Note:** Chhote numbers wala test kabhi bhi chhote type ko nahi pakad sakta. Isliye hidden tests me 2147483647 se thodi upar ki readings aur 10^13 ke paas ki readings hain.

## Jaancho aur seekho

Chalo sample `2984650731 2984659900` par code ka dry run karte hain.

[[visual:meter-dry-run]]

| Kadam | start | end | chhapa |
|---|---|---|---|
| read | 2984650731 | 2984659900 | – |
| line 1 | 2984650731 | 2984659900 | `Start: 2984650731` |
| line 2 | 2984650731 | 2984659900 | `End: 2984659900` |

Ab yahi input C++ me `int` ke saath trace karo. `cin >> start` ke baad `start` me 2147483647 hai aur read fail ho chuka hai. Chhapi hui line 1 `Start: 2147483647` hai, jo galat hai. Bug dekhne ke liye ye ek row kaafi hai.

**Time complexity (samay) kya hai?** O(D), jahan D reading ke digits ki ginti hai (zyada se zyada 14). Number padhne aur chhapne me har digit ka lagbhag ek kadam lagta hai. Humare liye ye ek fixed chhota kaam hai.

**Space complexity kya hai?** O(1): 8 bytes ke 2 box.

**Dilchasp observations.**

- 10^13 ko 14 digits chahiye, par `long long` box hamesha 8 bytes ka hota hai, value kuch bhi ho.
- Ek hi galti 2 alag verdict de sakti hai: Java me RE, C++ me WA. Dono ko "type check karo" ki tarah padhna seekho.
- Python aur JavaScript yahan is problem ko chhupa dete hain, par exam me language badlo to ye idea phir bhi zaroori hai.

**Aam galtiyan.**

- `int` use karna kyunki sample "normal number jaisa dikhta hai".
- C me `%lld` ki jagah `%d` use karna.
- Colon ke baad bina space `Start:2984650731` chhapna.
- Numbers comma ke saath chhapna, jaise `2,984,650,731`.

**Related sawaal.** `exchange-house-captains` try karo (2 naam jo jagah badalte hain), phir `mobile-number-long`, jahan 10 digit ke phone number ko bhi 64-bit box chahiye.

**Interview follow-up.** Factory ko shift me lage units chahiye, `end - start`. Kya ye difference `long long` ko overflow kar sakta hai? Nahi: dono values zyada se zyada 10^13 hain, to difference bhi. Par agar units ko price per unit se guna karo, to type chunne se pehle nayi sabse badi value phir se check karo.

**Box constraints se chuno: 10^13 int me nahi samaata, isliye long long ya long use karo.**
