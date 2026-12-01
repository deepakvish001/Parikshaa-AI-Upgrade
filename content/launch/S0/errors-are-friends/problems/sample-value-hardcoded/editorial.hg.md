## Samasya

**Shivajinagar bus depot ke board ko kisi bhi bus number `b` ke liye `Bus <b> is leaving now.` dikhana hai. Starter wala program bus 47 ke liye sahi hai, jo sample 1 ka number hai, aur baaki har bus ke liye galat. Hume galti dhoondh kar theek karni hai.**

```text
Input:  312
Output: Bus 312 is leaving now.
```

Ye bug chalaak hai. Starter pehla sample pass kar leta hai. Agar sirf ek baar test kiya, to lagega kaam ho gaya.

## Samasya samjho

Wrong Answer koi error message nahi deta. Yahan aur bhi mushkil hai, kyunki pehle sample par dekhne ko kuch galat hai hi nahi. Isliye hum starter ko **dono** samples par chalayenge.

> **Note:** Jo program sample pass kare, wo sahi program nahi hai. Wo ek input par sahi program hai. Judge ke paas bahut se hidden inputs hain, aur wo har ek check karta hai.

**Input.** Ek line me ek poora number: bus number. Starter ne ise pehle hi variable `b` me padh liya hai.

- `b` kitna chhota ho sakta hai? **1.** Kitna bada? **999.**
- Kya isme aage zero ho sakte hain, jaise `047`? **Nahi.**
- Kya ye kabhi gayab hota hai? **Nahi.** Hamesha bilkul ek number hota hai.

**Output.** Ek line, 3 tukdon me:

1. `Bus `, capital `B` aur ek space ke saath.
2. Number `b`.
3. ` is leaving now.`, shuru me ek space aur aakhir me full stop ke saath.

**Starter ko dono samples par chalao.** Har output ko expected ke bagal me rakho:

| Test | Expected | Starter chhapta hai |
|---|---|---|
| sample 1 (47) | `Bus 47 is leaving now.` | `Bus 47 is leaving now.` |
| sample 2 (312) | `Bus 312 is leaving now.` | `Bus 47 is leaving now.` |

Sample 1 match karta hai. Sample 2 nahi: expected line me 312 hai, starter me 47. Aakhri column phir dekho. **Dono inputs ke liye ek hi line hai.** Input badla, output nahi badla. Matlab output input par bilkul nirbhar nahi karta.

```text
RUN the program on every sample, not only the first
COMPARE each output with its expected output
NOTICE if the output stays the same when the input changes
FIND the typed value in the code
FIX one thing, and RUN all samples again
```

## Hal tak pahuncho

**Line dhoondho.** Starter me ek print statement hai. C++ me ye `cout << "Bus " << 47 << " is leaving now."` hai. Ye raha 47, seedha code me type kiya hua. Sameer ne bus 47 se test kiya, sahi line dekhi, aur ruk gaya. Program `b` ko kabhi use nahi karta, jabki `b` me asli number hai.

Programmers ke beech is galti ka ek naam hai: **hard-coded** value. Value code me fixed hai, isliye input ke saath badal nahi sakti. Ab kuch inputs ka sahi output nikaalte hain.

**Udaharan 1:** `47` → `Bus 47 is leaving now.`

Kyun ye example? Ye sample 1 hai. Bug wala starter ise pass karta hai, aur isi wajah se ek test kaafi nahi tha.

**Udaharan 2:** `312` → `Bus 312 is leaving now.`

Kyun ye example? Ye sample 2 hai, wo test jo bug dikhata hai. Output me 312 dikhna chahiye.

**Udaharan 3:** `1` → `Bus 1 is leaving now.`

Kyun ye example? Ye sabse chhota bus number hai. Ek digit wale number ke bhi dono taraf ek-ek space hona chahiye.

**Udaharan 4:** `999` → `Bus 999 is leaving now.`

Kyun ye example? Ye sabse bada bus number hai. Ye 47 se bahut door hai, to hard-coded value yahan saaf galat dikhegi.

**Observations.**

- Har example me fixed text same hai. Sirf number badalta hai.
- Output ka number hamesha input ka number hai. To use `b` se aana chahiye.
- Fixed shabdon ke beech code me likha koi bhi number shak ke laayak hai.

### Brute force

Dheema tareeka hai starter mita kar program shuru se dobara likhna: `Bus` likho, ek space, number, ek space, phir `is leaving now.` aur ek newline.

```text
DELETE the print statement
WRITE "Bus"
WRITE " "
WRITE the number from the input
WRITE " "
WRITE "is leaving now."
WRITE a newline
```

Agar har tukda sahi type kiya to ye chalta hai. Par dobara type karte waqt space kho dena aasaan hai, aur milta hai `Bus312 is leaving now.` Ye bilkul naya Wrong Answer hai. Dobara likhne se asli seekh bhi chhup jaati hai: bug ek type kiya hua number tha.

### Optimal

Targeted fix ek badlav hai: type kiye `47` ko variable `b` se badal do. Uske aas-paas ka fixed text pehle se sahi tha, to use waisa hi chhodte hain.

```text
BEFORE: PRINT "Bus " + 47 + " is leaving now."
AFTER:  PRINT "Bus " + b + " is leaving now."
```

C me starter me `printf("Bus %d is leaving now.\n", 47)` hai. `%d` me wo bharta hai jo comma ke baad aata hai. Fix hai wahan 47 ki jagah `b` rakhna.

**Ek galat raasta.** Ek aam aadha-fix hai fail hote sample 2 ko dekh kar 47 ko 312 kar dena. Ab sample 2 pass hota hai aur sample 1 fail, aur kisi bhi doosri bus wala har hidden test bhi fail. **Seekh: hard-coded value ko kabhi doosri hard-coded value se theek mat karo. Variable use karo.**

**Ek aur galat raasta.** Kuch learners 47 ko quotes wale `"b"` se badal dete hain. Ab board har bus ke liye `Bus b is leaving now.` dikhata hai. Ye bug aap pichhle sawaal me mil chuke ho: quotes variable ko saada text bana dete hain. `b` bina quotes ke likho.

## Code likho

Submit se pehle check karo:

- Kya print line ke andar koi number type kiya hua hai? Koi nahi hona chahiye.
- Kya print me variable `b` use hua hai?
- Kya `Bus` ke baad bilkul ek space aur `is` se pehle ek space hai?
- Kya line full stop par khatam hoti hai?
- Kya maine dono samples chalaye, aur kya ab dono match karte hain?

[[code-tabs]]

> **Note:** Kisi bhi sawaal ko submit karne se pehle code me wo number ya shabd dhoondho jo aapne sample se copy kiye. Agar mile, to poochho: "kya ye input se aana chahiye?"

## Jaancho aur seekho

Theek kiya program sample 1, `47`, par chalao.

[[visual:bus-fix-dry-run]]

| Kadam | b | line | chhapa |
|---|---|---|---|
| read | 47 | – | – |
| build | 47 | `Bus 47 is leaving now.` | – |
| print | 47 | `Bus 47 is leaving now.` | `Bus 47 is leaving now.` |

Sample 1 ab bhi pass hota hai. Ye fix se pehle bhi sach tha, to akele ye kuch saabit nahi karta. Ab sample 2 chalao. Aapko `Bus 312 is leaving now.` milta hai, jo match karta hai. Output input ke saath badalta hai, aur dono samples pass hote hain.

**Time complexity (samay) kya hai?** O(1). Hum ek chhoti line chhaapte hain, aur number me zyada se zyada 3 digits hain.

**Space complexity kya hai?** O(1). Hum ek number aur ek chhoti line rakhte hain.

**Dilchasp observations.**

- Sample 1 par bug dikhta hi nahi tha. Sirf ek doosre, alag input ne use dikhaya.
- "Alag inputs ke liye same output" hard-coded value ki sabse badi pehchaan hai.
- Fix ne code se ek number hataya. Achhe code me aam taur par sample values kam hoti hain, zyada nahi.

**Aam galtiyan.**

- Sirf pehla sample test karke submit kar dena.
- 47 ko 312 se badal dena.
- Line dobara type karte waqt space kho dena.
- Aakhir ka full stop bhool jaana.

**Related sawaal.** `quoted-variable-name` try karo (value ki jagah shabd name chhapa) aur phir `wrong-variable-printed` (ek line galat variable chhapti hai).

**Interview follow-up.** "Kaise pakka karoge ki koi hard-coded value nahi hai?" Apne 2 ya 3 input banao jo sample se bahut alag hon, jaise sabse chhota aur sabse bada. Agar output unke saath nahi badalta, to code me kuch fixed hai.

> **Note:** Galti-diary: kya hua (sample 1 pass, sample 2 par WA), kyun (47 code me type kiya tha), aur agli baar kya check karoge (har sample chalao, aur code me sample values dhoondho).

**Ek sample pass karna bahut kam saabit karta hai: har sample chalao, aur har badalne wali value input se aane do.**
