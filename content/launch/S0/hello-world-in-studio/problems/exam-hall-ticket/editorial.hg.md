## Samasya

**Exam office me Shukla ji har student ke liye ek hall ticket chhaapte hain. Ek naam, ek roll number aur ek room number ke liye program ko 3 line chhapni hain: `Name: <name>`, `Roll: <roll>` aur `Room: <room>`.**

```text
Input:  Nikhil 240517 12
Output: Name: Nikhil
        Roll: 240517
        Room: 12
```

Har line ek label, ek colon, ek space aur ek value hai. 3 values usi order me aati hain jis order me 3 line hain.

## Samasya samjho

Is sawaal me 2 numbers hain, aur dono "bas numbers" hain. Program unhe dekh kar alag nahi pehchaan sakta. Sirf padhne ka order aur har ek ke saath chhapa label unhe matlab dete hain.

> **Note:** Jab 2 values ka type same ho, to unhe ulat dene par compiler kabhi warning nahi dega. Sirf tests hi ise pakdenge.

**Input.** Ek line me teen values, jo starter pehle hi padh chuka hai:

- `name`: English letters ka ek shabd, 1 se 20 letters lamba.
- `roll`: roll number, 1 se 1000000 tak ka ek poora number.
- `room`: room number, 1 se 500 tak ka ek poora number.

Puchne wale sawaal:

- Input me pehle kaunsa number aata hai? **Roll number.** Phir room number.
- Roll number kitna bada ho sakta hai? **1000000**, jisme 7 digits hain. Pakka karo ki aapka variable ise rakh sake.
- Kya roll number room number se chhota ho sakta hai? **Haan.** Jaise roll 98 aur room 305. Size dekh kar andaaza mat lagao ki kaunsa kaunsa hai.

**Output.** Bilkul 3 line, isi order me:

1. `Name: ` aur naam.
2. `Roll: ` aur roll number.
3. `Room: ` aur room number.

Har label capital letter se shuru hota hai aur uske baad colon aur ek space aata hai.

**Process.** Kuch nahi. Hum 3 labelled values chhaapte hain. Yahan skill hai har value ko uske apne label ke saath, apni line par rakhna.

Solution ki shakal:

```text
READ name, roll, room      (already done by the starter)
PRINT "Name: " + name
PRINT "Roll: " + roll
PRINT "Room: " + room
```

## Hal tak pahuncho

Chalo kuch hall tickets haath se bharte hain.

**Udaharan 1:** `Nikhil 240517 12` → `Name: Nikhil`, `Roll: 240517`, `Room: 12`

Kyun ye example? Ye sample hai. Ye 3 line dikhata hai aur ek roll number jo 32767 se bada hai, jo ki 2-byte `short` ki sabse badi value hai.

**Udaharan 2:** `Farhana 98 305` → `Name: Farhana`, `Roll: 98`, `Room: 305`

Kyun ye example? Yahan roll number room number se chhota hai. Jo program inhe ulat de wo `Roll: 305` aur `Room: 98` chhaapta hai, jo utna hi sahi lagta hai. Sirf expected output bug dikhata hai.

**Udaharan 3:** `Kartik 1000000 500` → `Name: Kartik`, `Roll: 1000000`, `Room: 500`

Kyun ye example? Dono numbers sabse bade hain. Ye check karta hai ki roll number variable me samaata hai.

**Udaharan 4:** `Room 3 9` → `Name: Room`, `Roll: 3`, `Room: 9`

Kyun ye example? Student ka naam ek label jaisa hi hai. Output me `Room` do baar hai, ek baar value ki tarah aur ek baar label ki tarah. Program ko isse fark nahi padna chahiye.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Saari 3 line ek hi pattern follow karti hain: label, colon, space, value.
- `Roll` aur `Room` me sirf 2 letters ka fark hai. Type karte waqt inhe dheere padho.
- Input ka order aur output ka order same hai, isliye sabse seedha code hi sahi code hai.

### Brute force

Ek seedha tareeka hai 3 labels ek list me aur 3 values doosri list me rakhna. Phir har position ke liye line ek-ek character banana: label, `:`, ek space, value.

```text
labels ← ["Name", "Roll", "Room"]
values ← [name, roll, room]
FOR i from 0 to 2:
    line ← each letter of labels[i], then ":", then " ", then each character of values[i]
    PRINT line
```

Ye sahi hai, aur pattern achchhe se dikhata hai. Par sirf 3 line ke liye zaroorat se zyada code hai, aur lists me ek galti har line ko ek saath tod degi.

### Optimal

3 line seedhe chhaapo, har line ke liye ek print statement. C++ me har line `"\n"` se khatam karo. Java me `System.out.println` 3 baar use karo. C me 3 `printf` calls use karo.

```text
PRINT "Name: " + name
PRINT "Roll: " + roll
PRINT "Room: " + room
```

**Ek galat raasta.** Beginner galti se `cout << "Roll: " << room` type kar deta hai, kyunki 2 variable naam milte-julte hain. Sample par ye `Roll: 12` aur `Room: 240517` chhaapta hai. Dono numbers ticket par hain, bas ek-doosre ki jagah. Judge Wrong Answer kehta hai. **Seekh: type karte waqt label aur variable saath bolo: "Roll ko roll, Room ko room".**

**Ek aur galat raasta.** Ek line bachane ke liye koi `Roll: 240517 Room: 12` ek hi line me chhaap deta hai. Saare sahi characters hain, bas ek line break space ban gaya. Judge ko 3 ki jagah 2 line dikhti hain, isliye ye galat hai.

**Ek aur, C me.** Beginner sochta hai "roll number chhota number hai" aur `short roll` declare karta hai, `%hd` se padhta hai. `short` me zyada se zyada 32767 aata hai. Roll number 240517 isme nahi samaata, isliye program galat number chhaapta hai. `int` use karo, jo lagbhag 2 billion tak ke numbers rakhta hai.

> **Note:** Constraints me hamesha sabse badi value dekho aur pucho: "Kya mera variable type ise rakh sakta hai?" Yahan 1000000 `int` me aata hai, par `short` me nahi.

## Code likho

Submit se pehle check karo:

- Kya main bilkul 3 line chhaap raha hoon, order Name, Roll, Room me?
- Kya har label ke baad colon aur ek space hai?
- Kya `Roll` wali line `roll` chhaapti hai, aur `Room` wali line `room`?
- C me, kya `roll` ek `int` hai, `short` nahi?
- Kya maine variables use kiye, `Nikhil`, 240517 ya 12 nahi?

[[code-tabs]]

## Jaancho aur seekho

Chalo sample `Nikhil 240517 12` par code ka dry run karte hain.

[[visual:ticket-dry-run]]

| Kadam | name | roll | room | ab tak chhapa |
|---|---|---|---|---|
| read | `Nikhil` | 240517 | 12 | – |
| name-line | `Nikhil` | 240517 | 12 | `Name: Nikhil` |
| roll-line | `Nikhil` | 240517 | 12 | 2 line, aakhri `Roll: 240517` |
| room-line | `Nikhil` | 240517 | 12 | 3 line, aakhri `Room: 12` |

**Time complexity (samay) kya hai?** O(L), jahan L ticket ki lambai hai. Sabse lambe ticket me naam ke 20 letters, roll number ke 7 digits aur room number ke 3 digits hain, labels ke saath: 50 characters se kam.

**Space complexity kya hai?** Seedhe print ke saath O(1) extra. Brute force 2 chhoti lists rakhta hai, phir bhi bahut kam.

**Dilchasp observations.**

- Same type ki 2 values ulatna sabse aasaan hai aur pakadna sabse mushkil. `roll` aur `room` jaise saaf naam madad karte hain, par unhe padhna phir bhi padta hai.
- Jis test me dono numbers barabar hon, jaise `PRIYANKA 500 500`, wo ulta order nahi pakad sakta. Achchhe tests bahut alag numbers lete hain.
- Number ka size tab bhi maayne rakhta hai jab aap use sirf chhaapte ho. Pehle variable ko use rakhna padta hai.

**Aam galtiyan.**

- Roll aur room ulat gaye.
- 2 values ek line me.
- `Roll:` ki jagah `Roll No:` ya `Roll no.`.
- 7-digit roll number ke liye C me `short`.
- Sample ki values chhapna.

**Related sawaal.** `birthday-banner` try karo (naam aur umar ke saath 2 line), phir `roll-call-present` (class me roll call).

**Interview follow-up.** Agar school chahe ki roll number hamesha 7 digits me dikhe, jaise `Roll: 0000098`? Uske liye formatted print chahiye, jaise C me `printf("%07d")`. Plan wahi rehta hai; sirf ek value ko chhapne ka tareeka badalta hai.

> **Note:** Har chhape number ke liye 2 sawaal pucho: iske saath kaunsa label jaata hai, aur kya iska type sabse badi value rakh sakta hai? Ye 2 checks is chapter ki zyaadatar galtiyan pakad lete hain.

**Har value ko uske apne label ke saath, apni line par, itne bade variable me rakho jo use sambhaal sake.**
