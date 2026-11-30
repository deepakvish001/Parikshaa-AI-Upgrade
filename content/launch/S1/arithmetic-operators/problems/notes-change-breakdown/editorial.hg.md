## Samasya

**`a` rupees (0 se 10^6) jitne ho sake utne 500 ke notes se do, phir jitne ho sake utne 200 ke notes se, phir jitne ho sake utne 100 ke notes se. 3 counts aur abhi bhi bacha amount chhapo, jo 100 se kam hai.**

```text
Input:  1880
Output: 3 1 1 80
```

Ye problem ek chain hai. Har note sirf us hisse par kaam karta hai jo bada note peeche chhod gaya. `/` ginti deta hai, `%` wo deta hai jo agle note ko aage jaata hai.

## Samasya samjho

**Input.** Ek poora number `a`. Starter ne ise pehle hi padh liya hai.

- `a` kitna bada ho sakta hai? 10^6 tak. Yahan har value, aur har ginti, aaram se `int` me fit hoti hai.
- Kya `a` 0 ho sakta hai? **Haan.** Tab chaaron 4 numbers 0 hain.
- Kya `a` 100 se kam ho sakta hai? **Haan.** Tab koi note nahi lagta aur poora amount UPI se jaata hai.

**Output.** Ek line me 4 numbers aur single spaces, is order me: 500 ke notes, 200 ke notes, 100 ke notes, bache rupees.

**Process.** Harish hamesha sabse bada note pehle lete hain. Wo kabhi peeche nahi jaate. Jab 500 ke notes gin liye, to baaki ek nayi, chhoti problem hai jisme sirf 200 aur 100 ke notes hain. 200 ke notes ke baad, ye phir se ek chhoti problem hai.

> **Note:** "Jitne ho sake utne" `/` ka shabdon wala roop hai. "Jo abhi dena baaki hai" `%` ka shabdon wala roop hai. Jab dono baatein dikhen, to aap lagbhag hamesha ek hi number ke saath ek `/` aur ek `%` likhoge.

## Hal tak pahuncho

Chalo kuch amounts haath se dete hain.

**Udaharan 1:** `1880` → `3 1 1 80`

Kyun ye example? Ye pehla sample hai, aur har tarah ka note lagta hai. 1880 / 500 = 3 aur 1880 % 500 = 380. Phir 380 / 200 = 1 aur 380 % 200 = 180. Phir 180 / 100 = 1 aur 180 % 100 = 80. Check: 1500 + 200 + 100 + 80 = 1880.

**Udaharan 2:** `900` → `1 2 0 0`

Kyun ye example? Ye doosra sample hai. 500 ke 1 note ke baad, baaki 400 bilkul 200 ke 2 notes hain. Isliye 100 ki ginti 0 hai. Jo program 200 ke notes poore 900 se ginta hai wo 4 kehta hai, jo galat hai: 200 ke 4 notes aur 500 ka 1 note 1300 hai, 900 se zyada.

**Udaharan 3:** `499` → `0 2 0 99`

Kyun ye example? 500 ka koi note fit nahi hota, isliye pehli ginti 0 hai aur poora 499 aage jaata hai. 200 ke 2 notes 99 chhodte hain, jo 100 ke note ke liye bahut chhota hai.

**Udaharan 4:** `100` → `0 0 1 0`

Kyun ye example? Sirf sabse chhota note lagta hai. Ye dikhata hai ki 0 ginti bhi chhapti hai, taaki padhne wale ko hamesha 4 numbers dikhen.

**Observations.**

- 500 ke notes ke baad baaki 0 se 499 hai. Isliye 200 ke zyada se zyada 2 notes hain (400 fit hota hai, 600 nahi).
- 200 ke notes ke baad baaki 0 se 199 hai. Isliye 100 ka zyada se zyada 1 note hai.
- Aakhri bacha amount hamesha 0 se 99 hai.
- Kyunki 500, 200 aur 100 sab 100 ke multiples hain, bacha amount hamesha `a % 100` jaisa hi hota hai. Ye kaam ka check hai, par counts ke liye chain phir bhi chahiye.

### Brute force

Waise do jaise koi table par note ginta hai:

```text
FOR each note in 500, 200, 100:
    count ← 0
    WHILE a ≥ note: a ← a − note, count ← count + 1
    remember count
PRINT the 3 counts, then a
```

Ye saaf taur par sahi hai, kyunki ye bilkul wahi karta hai jo Harish karte hain. Par isme loops chahiye (S1 me aage) aur 10^6 ke liye ye ek ek karke 2000 notes deta hai. Ye hamara checker hai.

### Optimal

Har loop ko ek `/` aur ek `%` se badlo:

```text
READ a
n500 ← a / 500      r1 ← a % 500
n200 ← r1 / 200     r2 ← r1 % 200
n100 ← r2 / 100     left ← r2 % 100
PRINT n500, n200, n100, left
```

Har line ka shape ek jaisa hai: "ginti = rest / note, naya rest = rest % note". Sirf note aur rest ka naam badalta hai. Har rest ko apna naam (`r1`, `r2`) dene se chain padhna aur check karna aasaan ho jaata hai.

**Ek galat mod.** "200 ke notes `a / 200` hain." Ye bhool jaata hai ki 500 ke notes paise ka ek hissa pehle hi le chuke hain. `900` par ye 200 ke 4 notes kehta hai, aur diya gaya total `a` se zyada ho jaata hai. Har baad wali ginti rest use kare, `a` nahi.

**Ek aur galat mod.** "100 ke notes ka rest `a % 200` hai." Ye kareeb lagta hai, aur kuch amounts par chal bhi jaata hai, jaise `400`. Par `a % 200` 500 wala step phaand jaata hai. Jab 500 ke notes odd ginti me lage, to `a % 200` asli rest se 100 zyada hota hai. `1880` par ye 100 ke 1 ki jagah 0 notes ginta hai.

> **Note:** Aap shortcut `%=` se ek hi box dobara use kar sakte ho: `rest = a; n500 = rest / 500; rest %= 500;` aur aise hi aage. Ye theek hai. Khatra sirf tab hai jab aap galti se wapas `a` par jaate ho. Har rest ke naye naam is galti ko mushkil bana dete hain.

## Code likho

Submit se pehle ye check karo:

- Kya 200 ki ginti 500 ke notes ke baad bacha hissa use karti hai?
- Kya 100 ki ginti 200 ke notes ke baad bacha hissa use karti hai?
- Kya aakhri number 100 se kam hai?
- Kya order 500, 200, 100, left hai, single spaces ke saath?
- Python me kya maine `//` use kiya, `/` nahi?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `1880` par dry-run karte hain.

[[visual:mandi-notes-dry-run]]

| Step | n500 | r1 | n200 | r2 | n100 | left |
|---|---|---|---|---|---|---|
| fives | 3 | 380 | – | – | – | – |
| twos | 3 | 380 | 1 | 180 | – | – |
| ones | 3 | 380 | 1 | 180 | 1 | 80 |

Phir print line `3 1 1 80` likhti hai. Table se paison ka check karo: 3 × 500 + 1 × 200 + 1 × 100 + 80 = 1880. Ye `a` se milta hai.

Sabse bada input bhi try karo: `1000000`. 1000000 / 500 = 2000, rest 0 ke saath, isliye baaki counts 0 hain. Jawab `2000 0 0 0` hai.

**Time complexity (samay) kya hai?** O(1). `a` kuch bhi ho, 6 operations aur ek print.

**Space complexity kya hai?** O(1): kuch `int` boxes.

**Dilchasp observations.**

- Yahi chain notes ke kisi bhi set par chalti hai, bas sabse bade se sabse chhote ki taraf jao.
- Lines ka order maayne rakhta hai. Agar aap 200 ke notes se pehle 100 ke notes gino, to alag, galat bantwara milta hai.
- Check "note × ginti ka jod, plus left, barabar `a`" lagbhag har galti pakad leta hai.

**Aam galtiyan.**

- Baad wale step me rest ki jagah phir se `a` use karna.
- Counts galat order me chhapna.
- 0 hone par ginti chhapna bhool jaana.
- Python `/` ka `3` ki jagah `3.76` chhapna.

> **Note:** Paison ke liye bahut beginners decimals ki taraf jaate hain. Yahan saare amounts poore rupees hain, isliye poore number wale `/` aur `%` bilkul sahi hain. Decimals sirf rounding ki pareshani badhaate.

**Related problems.** `seconds-to-hms` yahi chain hai, notes ki jagah 3600 aur 60 ke saath. `equal-share-and-left` ek `/` aur ek `%` se mithai barabar baantta hai.

**Interview follow-up.** Agar cashier ke paas 2000 ke notes aur 50 ke notes bhi hote? 2000 ke liye upar ek line jodo aur 50 ke liye neeche ek line. Pattern nahi badalta: sabse bada pehle, aur har step pichhle step ke rest par kaam karta hai.

**`/` se gino, `%` se rest aage bhejo, aur kabhi poore amount par wapas mat jao.**
