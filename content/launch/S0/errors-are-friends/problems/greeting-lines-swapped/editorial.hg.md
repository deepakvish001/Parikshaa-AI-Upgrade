## Samasya

**Vidya Coaching Centre ki door screen ko har student ka swagat 2 line me karna hai: `Good morning, <name>` aur phir `Your class starts at 9`. Starter wala program chalta hai, par 2 line galat order me chhapta hai. Hume galti dhoondh kar theek karni hai.**

```text
Input:  Tanvi
Output: Good morning, Tanvi
        Your class starts at 9
```

Is baar hum khaali file se shuru nahi karte. Code pehle se likha hua hai. Humara kaam detective banna hai.

## Samasya samjho

Wrong Answer koi error message nahi deta. Program compile hua, chala, aur khatam hua. Bas usne wo nahi chhapa jo judge chahta tha. Isliye bug dhoondhne ke liye padhne ko koi message nahi hai. Hume **milana** padta hai.

> **Note:** Wrong Answer haar nahi hai. Ye jaankari hai. Judge keh raha hai, "tumhara output aur mera output same nahi hain". Pehla kaam ye dhoondhna hai ki wo theek kahan alag hote hain.

**Input.** Ek line me ek shabd: student ka naam. Starter ne ise pehle hi variable `name` me padh liya hai.

- Kya naam khaali ho sakta hai? **Nahi.** Isme 1 se 20 letters hain.
- Kya isme space ya digit ho sakte hain? **Nahi.** Sirf English letters.
- Kya hum iska case badalte hain? **Nahi.** Hum ise bilkul waisa hi chhaapte hain jaisa type hua.

**Output.** 2 line, isi order me:

1. `Good morning, ` aur phir naam.
2. `Your class starts at 9`, har student ke liye same.

**Method ka kadam 1: starter ko sample par chalao.** Input `Tanvi` ke saath Run dabao. Ab uska output expected output ke bagal me rakho, har row me ek line:

| Line | Expected | Starter chhapta hai |
|---|---|---|
| 1 | `Good morning, Tanvi` | `Your class starts at 9` |
| 2 | `Your class starts at 9` | `Good morning, Tanvi` |

Table dheere padho. Line 1 galat hai. Line 2 bhi galat hai. Par dhyaan se dekho: starter ki line 1 ke shabd wahi hain jo line 2 par hone chahiye, aur uski line 2 expected line 1 hai. Kuch gayab nahi hai. Kisi ki spelling galat nahi hai. **2 line aapas me badal gayi hain.**

Is chapter ke har "fix the bug" sawaal me hum yahi method use karenge:

```text
RUN the program on the sample input
COMPARE its output with the expected output, line by line
FIND the first line that differs, and say why in one sentence
FIX one thing in the code
RUN again and compare again
```

## Hal tak pahuncho

Code chhoone se pehle, kuch inputs ka sahi output haath se nikaalte hain. Fix ko test karne ke liye bhi yahi inputs use honge.

**Udaharan 1:** `Tanvi` → `Good morning, Tanvi`, phir `Your class starts at 9`

Kyun ye example? Ye sample hai. Yahin humne bug pakda, aur fix ke baad ise dobara chalayenge.

**Udaharan 2:** `A` → `Good morning, A`, phir `Your class starts at 9`

Kyun ye example? Ye sabse chhota allowed naam hai. Fix naam ki lambai par nirbhar nahi hona chahiye.

**Udaharan 3:** `aDiTi` → `Good morning, aDiTi`, phir `Your class starts at 9`

Kyun ye example? Ye case ka niyam jaanchta hai. Order theek karte waqt hume naam ko bhi "theek" karna shuru nahi karna.

**Udaharan 4:** `Lakshminarayanaswamy` → `Good morning, Lakshminarayanaswamy`, phir `Your class starts at 9`

Kyun ye example? Ye sabse lamba allowed naam hai (20 letters). C me char array me poore 20 letters aur end marker aane chahiye.

**Observations.**

- Har example me 2 line wahi hain jo starter ki 2 line hain. Sirf unka order badalta hai.
- Line 2 kabhi input par nirbhar nahi karti. Line 1 hi akeli line hai jo `name` use karti hai.
- To bug kisi line ke text me nahi hai. Bug is baat me hai ki har print statement **kahan** baitha hai.

**Line dhoondho.** Starter me 2 print statement hain. Program upar se neeche chalta hai, to jo pehle chhapta hai wahi output ki line 1 banta hai. Starter me class wali line pehle chhapti hai. Yahi ek baat poori table samjha deti hai.

### Brute force

Dheema tareeka hai starter ko mita kar poora program shuru se dobara likhna. Aap `Good morning, `, naam, ek newline, phir class wali line aur ek newline type karte ho, aur chhaapte ho.

```text
DELETE all the code below the input
TYPE line 1 again from the statement
TYPE line 2 again from the statement
PRINT both, in order
```

Ye chal sakta hai. Par iski 2 asli keemat hain. Pehli, dobara type kiya har character ek nayi galti ka naya mauka hai. Ek bahut aam galti hai capital M wala `Good Morning`, jo khud ek alag Wrong Answer hai. Doosri, aap kabhi nahi seekhte ki bug kya tha, to agle hafte wahi galti phir karoge.

### Optimal

Targeted fix ek hi badlav hai: 2 print statement ki jagah badal do. Unke andar ka text pehle se sahi tha, to hum kuch dobara type nahi karte. Bas greeting wala print class wale print ke upar le jaate hain.

```text
PRINT "Good morning, " + name      (moved up)
PRINT "Your class starts at 9"     (moved down)
```

**Ek galat raasta.** Kuch learners "order galat hai" dekh kar sab kuch ek print me jod dete hain: `"Good morning, " + name + " Your class starts at 9"`. Order ab sahi hai, par output me 2 ki jagah 1 line hai. Judge line-by-line milaata hai, to ye ab bhi Wrong Answer hai. **Seekh: jo bug mila wahi theek karo, output ki nayi shakal mat banao.**

**Ek aur galat raasta.** Kuch log "safe rehne ke liye" naam ka case badal dete hain, jaise `tanvi` ya `TANVI`. Statement kehta hai naam waisa hi rakho jaisa type hua. Fix ko wo cheez nahi badalni chahiye jo pehle se sahi thi.

## Code likho

Theek kiya code bas starter hai jisme 2 line ki jagah badli gayi hai. Submit se pehle check karo:

- Kya `name` wali line pehle chhapti hai, aur class wali line doosri?
- Kya maine exact text rakha: `Good morning, ` chhote `m` ke saath, ek comma, ek space?
- Kya `Your class starts at 9` bilkul waisa hai, sirf `Y` capital?
- Kya har print newline par khatam hota hai, taaki 2 line banein, 1 nahi?
- Kya maine aur kuch nahi chhapa, jaise normal output par koi debug line?

[[code-tabs]]

> **Note:** Theek kiye code ko starter se milao. Sirf 2 line ka order badla. Achha fix aksar chhota hota hai. Agar aapka fix bahut si lines chhoota hai, to ruko aur socho ki kya sach me bug mila.

## Jaancho aur seekho

Method ka aakhri kadam hai dobara chalana. Ye raha sample `Tanvi` par theek kiya program.

[[visual:greeting-fix-dry-run]]

| Kadam | name | line | ab tak chhapa |
|---|---|---|---|
| read | `Tanvi` | – | – |
| build | `Tanvi` | `Good morning, Tanvi` | – |
| first | `Tanvi` | `Good morning, Tanvi` | line 1 |
| second | `Tanvi` | `Good morning, Tanvi` | line 1, line 2 |

Ab phir se line-by-line milao. Line 1 dono column me `Good morning, Tanvi` hai. Line 2 dono me `Your class starts at 9` hai. Output match karte hain, to hum submit kar sakte hain.

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 20). Hum naam ek baar aur fixed line ek baar chhaapte hain.

**Space complexity kya hai?** Judi hui line 1 ke liye O(L). Tukde ek ke baad ek chhapne me extra jagah nahi lagti.

**Dilchasp observations.**

- Print statements ka order hi output ki lines ka order hai. Computer unhe aapke liye kabhi aage-peeche nahi karta.
- Swap wala bug sample par bhi fail hota hai, to pehli run hi use dikha deti hai. Ye kismat hai: kuch bug sirf hidden tests par dikhte hain.
- Asli kaam comparison table ne kiya. Jab dikha ki na kuch gayab hai na kuch galat spelling, to sirf ek hi wajah bachi.

**Aam galtiyan.**

- Lines dobara type karna aur nayi typo daal dena, jaise `Good Morning` ya `Good morning,Tanvi`.
- Dono line ko ek me jod dena.
- Naam ka case badal dena.
- Normal output me debug print chhod dena.

**Related sawaal.** Agla `quoted-variable-name` try karo (program variable ki jagah ek shabd chhapta hai), phir `wrong-variable-printed` (ek line galat variable chhapti hai).

**Interview follow-up.** "Aapka program sample pass karta hai par ek hidden test fail. Kya karoge?" Apna chhota input banao, haath se expected output nikaalo, aur us par wahi compare table chalao. Method nahi badalta.

> **Note:** Ise galti-diary me likho: kya hua (WA), kyun (print statements galat order me the), aur agli baar kya check karoge (output ko upar se neeche statement se milao).

**Chalao, line-by-line milao, line dhoondho, ek cheez theek karo, phir chalao: har Wrong Answer aise hi suljhta hai.**
