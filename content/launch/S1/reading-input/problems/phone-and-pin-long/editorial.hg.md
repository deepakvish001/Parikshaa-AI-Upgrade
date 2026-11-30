## Samasya

**Ek blood donation camp me volunteer donor ka 10 digit ka phone number aur 6 digit ka PIN ek line par type karta hai. Dono padho aur 2 line chhapo: `Phone: <p>` aur `PIN: <pin>`.**

```text
Input:  9876543210 141001
Output:
Phone: 9876543210
PIN: 141001
```

Reads aasaan dikhte hain: 2 numbers, ek line. Trap pehle number ke size me hai. Phone number `int` me fit nahi hota.

## Samasya samjho

Pehle reading table banao, aur is baar har number ke saath uski sabse badi value likho.

| Value | Kahan | Sabse badi value | Type | C++ | Java |
|---|---|---|---|---|---|
| phone | line 1, pehle | 9999999999 | 64-bit | `long long phone; cin >> phone;` | `in.nextLong()` |
| pin | line 1, doosra | 999999 | 32-bit | `int pin; cin >> pin;` | `in.nextInt()` |

- Phone number 6000000000 se 9999999999 tak hai. Har sahi phone number 2147483647, sabse bade `int`, se upar hai. Sirf kuch nahi: **saare**.
- PIN 100000 se 999999 tak hai, isliye `int` theek hai.
- 2 numbers ek line par hain, beech me ek space.

**Output.** 2 line: `Phone: ` aur phone number, phir `PIN: ` aur PIN.

> **Note:** Yahan type **read** tay karta hai, kisi bhi hisaab se pehle. Agar dabba chhota hai, to value program me aate hi toot jaati hai, aur baad me aap kuch bhi karo use theek nahi kar sakte.

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain, aur har ek ke liye poochho: kya phone `int` me aata hai?

**Udaharan 1:** `9876543210 141001` → `Phone: 9876543210` / `PIN: 141001`

Kyun ye example? Ye pehla sample hai. 9876543210 sabse bade `int` se 4 guna se bhi zyada hai. `int` phone wala koi bhi program yahan fail hota hai.

**Udaharan 2:** `6000000000 110001` → `Phone: 6000000000` / `PIN: 110001`

Kyun ye example? Ye doosra sample hai, sabse chhote allowed phone number ke saath. Sabse chhota bhi 2147483647 se bada hai. Isliye koi "chhota" phone number nahi jise `int` bacha sake.

**Udaharan 3:** `9999999999 999999` → `Phone: 9999999999` / `PIN: 999999`

Kyun ye example? Dono numbers apni sabse badi value par hain. `long long` 9999999999 ko aaraam se rakhta hai, aur `int` 999999 ko aasaani se.

**Udaharan 4:** `7000000001 560001` → `Phone: 7000000001` / `PIN: 560001`

Kyun ye example? Phone ke beech me zero hain. Hum number chhaapte hain, uska rounded ya chhota roop nahi, isliye har digit waisa hi bahar aana chahiye jaisa andar gaya.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Phone 64-bit value hai; PIN 32-bit value. Ek line ke 2 numbers ko 2 alag types chahiye ho sakte hain.
- Hum phone se kabhi hisaab nahi karte, par yahan use number ki tarah padhte hain, isliye type ko use rakhna hoga.

### Brute force

Sabse seedha tareeka numbers banata hi nahi. Ye line ko space par kaat-ta hai aur dono tukdon ko text ki tarah copy karta hai.

```text
line ← the whole line, as text
space ← position of the space
phone ← text before space
pin ← text after space
PRINT "Phone: ", phone
PRINT "PIN: ", pin
```

Ye type ka sawaal poori tarah taal deta hai, aur sirf chhaapne ke liye chal jaata hai. Par text ki tarah padha phone number kisi range se check nahi ho sakta, aur aage ke sawaalon me, jahan values jodni ya milani hon, text kaafi nahi.

### Optimal

Har value ko seedha aise type me padho jo use fit kare:

```text
phone ← read long long (Java: nextLong)
pin   ← read int
PRINT "Phone: ", phone
PRINT "PIN: ", pin
```

**Ek galat raasta.** C++ me learner `int phone = 0, pin = 0; cin >> phone >> pin;` likhta hai. `9876543210` ka read fail hota hai. C++11 se, `phone` tab 2147483647 par set ho jaata hai, aur stream padhna band kar deti hai, isliye `pin` kabhi padha nahi jaata aur 0 hi rehta hai. Program bina kisi error message ke `Phone: 2147483647` aur `PIN: 0` chhaapta hai. **Seekh: chhota type value ko read par hi tod deta hai, aur C++ me ye uske baad ke har read ko bhi tod sakta hai.**

**Ek aur galat raasta.** Java me yahi aadat phone ke liye `in.nextInt()` hai. `Integer.parseInt` 10 digits dekhta hai jo fit nahi hote, exception throw karta hai, aur program ruk jaata hai. Judge Runtime Error kehta hai.

**Teesra galat raasta.** Learner pehle PIN padhta hai, phir phone. Program `Phone: 141001` aur `PIN: 9876543210` chhaapta hai. Dono types shayad kaafi bade bhi hon, phir bhi output values ulat deta hai. Usi kram me padho jo statement deta hai.

> **Note:** C me `long long` `%lld` se padha aur `%lld` se chhapa jaata hai. Use `%d` se padhne par wo galat bytes me likhta hai aur galat value deta hai.

## Code likho

Submit se pehle ye check karo:

- Kya phone `long long` (C++, C) ya `nextLong()` se padha `long` (Java) hai?
- Kya maine pehle phone aur phir PIN padha?
- C me, kya maine phone ke liye `scanf` aur `printf` dono me `%lld` use kiya?
- Kya labels bilkul `Phone: ` aur `PIN: ` hain, colon ke baad ek space ke saath, `PIN` capital me?
- Kya maine 2 line chhapi, phone pehle?

[[code-tabs]]

> **Note:** JavaScript me `Number` poore numbers ko lagbhag 9·10^15 tak bilkul sahi rakhta hai, isliye 9999999999 safe hai. Python me `int` ki koi seema nahi. Sirf C, C++ aur Java aapse size chunwaate hain.

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:donor-card-dry-run]]

| Kadam | phone | pin | chhapa |
|---|---|---|---|
| read-phone | 9876543210 | – | – |
| read-pin | 9876543210 | 141001 | – |
| print-phone | 9876543210 | 141001 | `Phone: 9876543210` |
| print-pin | 9876543210 | 141001 | 2 line |

Ab C++ me `int phone` ke saath table dobara chalao. read-phone wali row 2147483647 dikhati hai. read-pin wali row 0 dikhati hai, kyunki stream ne haar maan li. Baad ki dono rows galat values copy karti hain. Ek galat type ne 2 values bigaad di.

**Time complexity (samay) kya hai?** O(1). Hum 2 numbers padhte hain aur 2 chhoti lines chhaapte hain.

**Space complexity kya hai?** O(1): ek `long long` aur ek `int`.

**Dilchasp observations.**

- Is sawaal me **har** test `int` phone ko todta hai, kyunki sabse chhota phone number bhi 2147483647 se upar hai.
- C++ aur Java alag tarah fail hote hain: C++ me chupchaap galat jawab, Java me crash.
- Jo value kabhi maths me use nahi hoti, use bhi sahi type chahiye agar aap use number ki tarah padhte ho.

**Aam galtiyan.**

- C++ me `int phone` ya Java me `in.nextInt()`.
- C me `%lld` ki jagah `%d`.
- Phone se pehle PIN padhna.
- `Pin:` ya `Phone :` likhna, alag case ya spacing ke saath.

**Related sawaal.** Wapas `char-then-number` par jao, jahan ek line ki 2 values ko bhi 2 alag types chahiye. Phir `big-ticket-number` try karo, jahan phir ek bada number type tay karta hai.

**Interview follow-up.** Asli app me phone number ko number ki tarah rakhoge ya text ki tarah? Aam taur par text: phone numbers `+91` ya `0` se shuru ho sakte hain, aur koi 2 phone numbers jodta nahi. Judge ke sawaal me jo kehta hai "ek poora number padho", use aise type me padho jo fit ho.

> **Note:** Reading table me har variable ke saath hamesha uski sabse badi value likho. Agar wo 2147483647 se zyada hai, to koi bhi code likhne se pehle `long long` / `long` likh do.

**Har value ko aise type me padho jo uske sabse bade case me fit ho: 10 digit ke phone ko `long long` / `long` chahiye, 6 digit ka PIN `int` me aata hai.**
