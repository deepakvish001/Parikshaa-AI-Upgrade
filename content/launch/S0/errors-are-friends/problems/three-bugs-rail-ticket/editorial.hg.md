## Samasya

**Ticket card me 3 line dikhni chahiye: `Passenger: <name>`, `Train: <train>` aur `Coach: <coach>`. Starter ka program chalta hai, par isme 3 alag kism ki 3 galtiyan hain. Teeno 3 dhoondho aur theek karo.**

```text
Input:  Meera 12951 B2
Output: Passenger: Meera
        Train: 12951
        Coach: B2
```

Ye ek stretch sawaal hai. Har bug akele me wahi hai jo is chapter me pehle mil chuka hai. Nayi skill hai shaant rehna jab kai bugs ek saath mile hon.

## Samasya samjho

Ye 3 bugs wala "bug theek karo" sawaal hai. Jab output ek saath kai jagah galat ho, to sab kuch dobara likhne ka mann karta hai. Mat karo. Tareeka ab bhi kaam karta hai: milao, ek cheez theek karo, dobara chalao. Bas 3 round lagte hain.

> **Note:** Kai bugs hon to hamesha sabse upar wala farak pehle theek karo. Upar ka fix uske neeche ki har line ko khiska sakta hai, isliye baaki table tabhi samajh aati hai jab upar sahi ho.

**Input.** Ek line: 1 se 20 English letters ka naam, 10000 se 99999 tak ka train number, aur `B2` jaisa coach (1 capital letter, phir 1 digit). Starter ne inhe `name`, `train` aur `coach` me pehle hi padh liya hai. Wo hissa sahi hai.

**Output.** Bilkul 3 line, isi order me: `Passenger: ` aur naam, `Train: ` aur train number, `Coach: ` aur coach.

**Starter.** Ye C++ version hai. Baaki languages me bhi yahi lines hain.

```cpp
cout << "DEBUG name=" << name << " train=" << train << " coach=" << coach << "\n";
cout << "Passenger: " << name << "\n";
cout << "Train: " << coach << "\n";
cout << "Coch: " << train << "\n";
```

Round 1: starter ko sample `Meera 12951 B2` par chalao aur milao.

| Line | Expected | Starter chhaapta hai |
|---|---|---|
| 1 | `Passenger: Meera` | `DEBUG name=Meera train=12951 coach=B2` |
| 2 | `Train: 12951` | `Passenger: Meera` |
| 3 | `Coach: B2` | `Train: B2` |
| 4 | (kuch nahi) | `Coch: 12951` |

Har line alag hai. Bura lagta hai, par dobara dekho: starter 4 line chhaapta hai, aur expected output me 3 hain. Line 1 faltu hai. Baaki table ek line neeche khisak gayi hai. Jab tak line 1 theek na ho, hum lines 2 se 4 ko parakh nahi sakte.

## Hal tak pahuncho

Chalo kuch inputs ke liye sahi card nikaalte hain.

**Udaharan 1:** `Meera 12951 B2` → `Passenger: Meera`, `Train: 12951`, `Coach: B2`.

Kyun ye example? Ye sample hai, aur is editorial ki har round wali table isi se bani hai.

**Udaharan 2:** `A 10000 A0` → `Passenger: A`, `Train: 10000`, `Coach: A0`.

Kyun ye example? Isme sabse chhoti values hain. Bugs values par nirbhar nahi, isliye ye bhi sample ki tarah hi fail hota hai jab tak teeno 3 theek na hon.

**Udaharan 3:** `Coch 12345 C0` → `Passenger: Coch`, `Train: 12345`, `Coach: C0`.

Kyun ye example? Naam galat label jaisa hi hai. Hum labels code me theek karte hain. Input kabhi nahi badalte, to `Coch` naam hi rehta hai.

**Udaharan 4:** `Kiran 16032 M3` → `Passenger: Kiran`, `Train: 16032`, `Coach: M3`.

Kyun ye example? Ye humara anti test hai. Jo bhi half-fix 3 me se 1 bug chhod de, wo is par fail hota hai, baaki har test ki tarah.

**Observations.**

- 3 bugs 3 kism ke hain: ek faltu line, galat lines me values, aur galat spelling wala label.
- Input padhna sahi hai. Har bug printing me hai.
- Debug line ek pal ke liye sach me kaam ki hai: wo dikhati hai ki `train` 12951 hai aur `coach` `B2` hai. To swap print lines me hai, padhne me nahi.

### Brute force

Brute force tareeka hai starter ko chhod kar program shuru se dobara likhna: 3 shabd padho aur unhe 3 labels ke saath chhapo.

```text
READ name, train, coach
PRINT "Passenger: " + name
PRINT "Train: " + train
PRINT "Coach: " + coach
```

4 line ke liye ye chal sakta hai. Par dabaav me rewrite aksar naya bug laata hai, aur galat aadat sikhaata hai. 200 line aur 3 bugs wale asli project me rewrite koi option nahi. Neeche wala tareeka hai.

### Optimal

Optimal tareeka 3 targeted fixes hai, har ek ke baad ek run.

**Fix 1: sabse upar wala farak.** Line 1 `DEBUG` se shuru hoti hai. Wo code line delete karo. Dobara chalao:

| Line | Expected | Ab chhaapta hai |
|---|---|---|
| 1 | `Passenger: Meera` | `Passenger: Meera` |
| 2 | `Train: 12951` | `Train: B2` |
| 3 | `Coach: B2` | `Coch: 12951` |

Line 1 ab match karti hai, aur table ab khiski hui nahi hai. Ab hum ise theek se padh sakte hain.

**Fix 2: line 2.** `Train:` ke baad hume `B2` dikhta hai, jo coach hai. Code `train` ki jagah `coach` chhaapta hai, aur agli line ulta karti hai. Un print lines me 2 variables ki jagah badlo. Dobara chalao: line 2 `Train: 12951` hai, aur line 3 `Coch: B2` hai.

**Fix 3: line 3.** Letter by letter bolo: `C`, `o`, phir `c` jahan hum `a` chahte hain. `Coch` ko `Coach` karo. Dobara chalao: teeno 3 lines match.

```text
round 1: delete the DEBUG line           → run, compare
round 2: swap train and coach in prints  → run, compare
round 3: "Coch: " → "Coach: "            → run, compare: all 3 lines match
```

**Ek galat raasta.** Learner pehli table me 4 galat rows dekhta hai aur tay karta hai ki "sab toota hai", to labels, order aur padhna sab ek saath badal deta hai. Ab padhna bhi toot gaya, aur use pata nahi kis badlav ne kya kiya. **Seekh: ek fix, ek run. Har run ke baad ki table batati hai kya baaki hai.**

**Ek aur galat raasta.** 2 fixes ke baad output lagbhag sahi dikhta hai, aur learner submit kar deta hai. 1 bug baaki wala har half-fix har test fail karta hai, kyunki har bug har test par hai. Humare tests me aise 3 half-fixes shaamil hain.

## Code likho

Theek kiya program starter hi hai, ek line delete aur 2 line badli hui. Submit se pehle ye check karo:

- Kya maine `DEBUG` line poori delete ki?
- Kya `Train:` ke baad `train` aur `Coach:` ke baad `coach` aata hai?
- Kya aakhri label ki spelling `Coach` hai, colon aur ek space ke saath?
- Kya teesre fix ke baad dono samples chalaye?

[[code-tabs]]

> **Note:** Debug karte waqt kaagaz par ek chhoti table rakho: round, kya badla, aur run ke baad kaunsi lines match hui. Isse aap gol-gol ghoomne se bachte ho.

## Jaancho aur seekho

Chalo theek kiye code ka sample `Meera 12951 B2` par dry run karte hain.

[[visual:rail-ticket-dry-run]]

| Kadam | name | train | coach | ab tak chhapa |
|---|---|---|---|---|
| read | `Meera` | 12951 | `B2` | – |
| passenger | `Meera` | 12951 | `B2` | 1 line |
| train | `Meera` | 12951 | `B2` | 2 line |
| coach | `Meera` | 12951 | `B2` | 3 line |

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 20). Train number aur coach chhote aur fixed size ke hain.

**Space complexity kya hai?** Naam ke liye O(L), aur kuch extra nahi.

**Dilchasp observations.**

- Sabse upar ki faltu line neeche ki har line ko galat dikhati hai. Use pehle theek karne se baaki 2 bugs aasaani se dikh gaye.
- Delete karne se pehle debug line ne saabit kiya ki values sahi padhi gayi thi. Bug bhi ek suraag ho sakta hai.
- Table me galat rows ki ginti 4, phir 2, phir 1, phir 0 hui. Progress aisi dikhti hai.

**Aam galtiyan.**

- Teeno 3 bugs ek saath theek karne ki koshish.
- Swap ko padhne ka order badal kar theek karna. `train` number hai aur `coach` shabd, to C++ aur Java me isse padhna toot jaata hai.
- 2 fixes ke baad submit kar dena.
- Debug line delete karne ki jagah khiskaana.

**Related sawaal.** Agar 3 bugs zyada lage to `two-bugs-fee-slip` par wapas jao, phir `greeting-lines-swapped` try karo (galat order me lines, jo ye table wala tareeka bhi pakadta hai).

**Interview follow-up.** "Ek test fail hota hai aur aapko 3 problems milti hain. Pehle kaunsi theek karoge?" Jo output me sabse pehle aati hai, kyunki wo baaki ko chhupa ya khiska sakti hai. Phir dobara chalao aur phir dekho.

> **Note:** Apni galti-diary me yahan mili 3 kism likho: faltu output, galat jagah values, galat spelling wala label. Is stage ke zyaadatar Wrong Answers inhi me se ek hote hain.

**Bugs kitne bhi hon, loop wahi hai: milao, sabse upar wala farak theek karo, dobara chalao.**
