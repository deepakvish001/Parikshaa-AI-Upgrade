## Samasya

**Jaipur ki ek courier dukaan har parcel ke liye 2-line ka label chhapti hai: `City: <city>` aur phir `PIN: <pin>`. Starter wala program chalta hai, par uski PIN wali line phir se city dikhati hai. Hume galti dhoondh kar theek karni hai.**

```text
Input:  Jaipur
        302001
Output: City: Jaipur
        PIN: 302001
```

Starter lagbhag sahi hai. Ek line ka ek chhota tukda galat hai, aur humara kaam theek wahi tukda dhoondhna hai.

## Samasya samjho

Judge ne Wrong Answer kaha, to padhne ko koi error message nahi hai. Hum lesson wala method use karte hain: sample par chalao, line-by-line milao, line dhoondho, ek cheez theek karo, phir chalao.

> **Note:** Jab output me bahut si lines hon, to sabse kaam ka sawaal hai: "**pehli** alag line kaunsi hai?" Uske upar sab sahi hai aur use chhod sakte ho. Bug usi line par hai ya uske theek pehle.

**Input.** 2 line. Starter ne dono pehle hi padh li hain:

- Line 1 city hai, 1 se 15 letters ka ek shabd, `city` me padha hua.
- Line 2 PIN code hai, 100000 se 999999 tak ka poora number, `pin` me padha hua.
- Kya hum city ka case badalte hain? **Nahi.** Hum use waisa hi chhaapte hain jaisa type hua.

**Output.** 2 line:

1. `City: ` (ek colon aur ek space) aur phir city.
2. `PIN: ` (capitals me, ek colon aur ek space) aur phir PIN code.

**Starter ko sample par chalao.** Input `Jaipur` aur 302001 ke saath output bagal-bagal rakho:

| Line | Expected | Starter chhapta hai |
|---|---|---|
| 1 | `City: Jaipur` | `City: Jaipur` |
| 2 | `PIN: 302001` | `PIN: Jaipur` |

Line 1 character-by-character match karti hai. To pehli alag line, line 2 hai. Ab line 2 ke andar dekho. Label `PIN: ` sahi hai. Uske baad ki value `Jaipur` hai, jo PIN code hai hi nahi. Ye city hai, line 1 ki value.

```text
RUN the program on the sample input
COMPARE its output with the expected output, line by line
FIND the first line that differs: line 2
LOOK inside it: the label is right, the value is wrong
FIX the one wrong piece, and RUN again
```

## Hal tak pahuncho

**Line dhoondho.** Output ki line 2 code ke doosre print se aati hai. Python me wo `print("PIN: " + city)` hai. Label ke baad chhapi value variable `city` hai. Wo `pin` honi chahiye.

Aisa bug hota kaise hai? Bahut baar copy-paste se. Mehul ne line 1 likhi, line 2 banane ke liye use copy kiya, label badla, aur variable badalna bhool gaya. Isiliye line 2 line 1 jaisi itni dikhti hai.

Ab kuch inputs ka sahi output haath se nikaalte hain.

**Udaharan 1:** `Jaipur`, 302001 → `City: Jaipur`, phir `PIN: 302001`

Kyun ye example? Ye sample hai, jahan humne bug dhoondha. Fix ke baad ise dobara chalayenge.

**Udaharan 2:** `A`, 100000 → `City: A`, phir `PIN: 100000`

Kyun ye example? Isme sabse chhoti city aur sabse chhota PIN code hai. Dono values ab bhi apne-apne label ke baad baithni chahiye.

**Udaharan 3:** `PIN`, 560001 → `City: PIN`, phir `PIN: 560001`

Kyun ye example? City ki spelling label jaisi hai. Ye yaad dilata hai ki label fixed text hai aur value ek variable. Dikhne me same hon tab bhi ye 2 alag cheezein hain.

**Udaharan 4:** `Tiruchirappalli`, 620001 → `City: Tiruchirappalli`, phir `PIN: 620001`

Kyun ye example? Ye sabse lambi city hai (15 letters). C me bahut chhota char array ise kaat dega, aur phir PIN code bhi sahi nahi padha jaayega.

**Observations.**

- Har example me line 1 `city` use karti hai aur line 2 `pin`. Har label ka apna variable hai.
- Bug wali line 2 hamesha wahi text dikhati hai jo line 1 ke aakhir me hai. Ye pattern seedha galat variable ki taraf ishaara karta hai.
- Starter PIN code kabhi chhapta hi nahi, jabki wo padha gaya tha. Jo value padhi jaaye par kabhi use na ho, wo ek suraag hai.

### Brute force

Dheema tareeka hai starter mita kar program shuru se dobara likhna: 2 input line text ki tarah padho, phir poora label banao, `City: ` aur pehli line, ek newline, `PIN: ` aur doosri line, ek newline, aur chhapo.

```text
DELETE everything below the input
READ the 2 input lines again, as text
BUILD "City: " + line 1 + newline
BUILD "PIN: " + line 2 + newline
PRINT the whole label
```

Ye chalta hai. Par starter ki line 1 pehle se sahi thi, aur ab aapne use phenk kar dobara type kiya. Dobara type ki har line nayi typo la sakti hai, jaise `Pin:` ya `City :`. Aur ye bhi kuch nahi seekhte ki line 2 galat kyun thi.

### Optimal

Targeted fix ek shabd hai: line 2 ke print me `city` ko `pin` kar do. Label wahi rehta hai. Line 1 wahi rehti hai.

```text
PRINT "City: " + city     (already right, not touched)
PRINT "PIN: " + pin       (city changed to pin)
```

C me badlav thoda bada hai, kyunki format value se match hona chahiye. Starter me `printf("PIN: %s\n", city)` hai. PIN code ek number hai, to fix hai `printf("PIN: %d\n", pin)`: poore number ke liye `%d`, aur variable `pin`.

**Ek galat raasta.** Kuch learners "values mix ho gayi hain" dekh kar **dono** line badal dete hain: line 1 par `pin` aur line 2 par `city` chhaapte hain. Ab PIN code dikhta hai, par City wali line par, aur PIN wali line ab bhi city dikhati hai. Pehli alag line, line 2 thi, to line 1 ko kabhi chhoona hi nahi chahiye tha. **Seekh: sirf wahi line theek karo jiski taraf tulna ishaara kare.**

**Ek aur galat raasta.** C me koi learner "jagah bachane" ke liye char array ko 8 ka kar sakta hai. `Tiruchirappalli` jaisi city me 15 letters hain, to wo kat jaati hai, aur city ka baaki hissa wahan padha jaata hai jahan PIN code hona chahiye. Array ko 15 letters aur end marker ke liye kaafi bada rakho.

## Code likho

Submit se pehle check karo:

- Kya line 1 `city` aur line 2 `pin` chhapti hai?
- Kya har label exact hai: `City: ` capital C ke saath, `PIN: ` poora capital, dono me colon ke baad ek space?
- C me, kya PIN wali line `%d` use karti hai, kyunki `pin` ek number hai?
- Kya maine line 1 bilkul waisi hi chhodi?
- Kya maine sample dobara chalaya aur dono line milayi?

[[code-tabs]]

> **Note:** Copy-paste tez hai, par wo purana variable bhi copy kar deta hai. Print line paste karne ke baad use ek baar aur padho aur poochho: "kya is label ke liye ye sahi variable hai?"

## Jaancho aur seekho

Theek kiya program sample `Jaipur` aur 302001 par chalao.

[[visual:label-fix-dry-run]]

| Kadam | city | pin | ab tak chhapa |
|---|---|---|---|
| city | `Jaipur` | – | – |
| pin | `Jaipur` | 302001 | – |
| first | `Jaipur` | 302001 | `City: Jaipur` |
| second | `Jaipur` | 302001 | `City: Jaipur`, `PIN: 302001` |

Phir se milao. Line 1 dono output me `City: Jaipur` hai. Line 2 dono me `PIN: 302001` hai. Phir doosra sample, `Madurai` aur 625001, try karo taaki pakka ho ki fix input ke saath chalta hai.

**Time complexity (samay) kya hai?** O(L), jahan L city ki lambai hai (zyada se zyada 15). PIN code me hamesha 6 digits hote hain.

**Space complexity kya hai?** City rakhne ke liye O(L). PIN code ek number hai.

**Dilchasp observations.**

- Label sahi tha aur value galat. Line ke 2 hisson ko hamesha alag-alag check karo.
- Jo value program padhta hai par kabhi chhapta nahi, wo galat variable ka mazboot ishaara hai.
- Bug isliye bacha raha kyunki dono variables ki values akele me theek lagti hain. Sirf tulna ne use dikhaya.

**Aam galtiyan.**

- Jo line alag hai uski jagah dono line badal dena.
- C me PIN code ke liye `%s` use karna.
- Theek karte waqt label `Pin:` type kar dena.
- 15-letter city ke liye bahut chhota char array.

**Related sawaal.** `sample-value-hardcoded` try karo (variable ki jagah type kiya number) aur phir `missing-newline-two-values` (2 values jo ek hi line par aa jaati hain).

**Interview follow-up.** "Aapke output me 50 lines hain aur line 37 galat hai. Bug jaldi kaise dhoondhoge?" Pehli alag line dhoondho, phir wo print dhoondho jo wo line banata hai. Uske pehle sab pehle se sahi hai.

> **Note:** Galti-diary: kya hua (line 2 par WA), kyun (paste kiya print ab bhi `city` use kar raha tha), aur agli baar kya check karoge (har label ke baad uska apna variable ho).

**Pehli alag line dhoondho, uske andar dekho, aur sirf wahi tukda badlo jo galat hai.**
