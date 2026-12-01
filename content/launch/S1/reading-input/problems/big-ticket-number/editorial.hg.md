## Samasya

**Jodhpur se Ahmedabad jaane wali ek night bus har passenger ko 10^15 tak bada ticket number deti hai. Ek line me pehle ticket number aur phir passenger ka pehla naam hota hai. `<name> holds ticket <t>` chhapo.**

```text
Input:  482913075561204 Asha
Output: Asha holds ticket 482913075561204
```

Starter khaali hai. Har value ka read aapko chunna hai, aur ticket ka type bahut maayne rakhta hai.

## Samasya samjho

**Input.** Ek line me 2 values, ek space se alag.

- Pehli value: **ticket number** t. Ye 1 se 10^15 tak ka poora number hai, aage zero nahi.
- Doosri value: **pehla naam**. Isme 1 se 20 English letters hain aur koi space nahi, isliye ye ek word hai.

**Output.** Ek line: naam, phir ` holds ticket `, phir number. Output ka order input ke order se ulta hai.

**Process.** Kuch nahi. Par number bada hai, isliye dabba bhi bada chahiye.

Format ko reads me badlo:

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| ticket | 1 to 10^15, too big for `int` | `long long ticket; cin >> ticket;` | `in.nextLong()` |
| name | one word, 1 to 20 letters | `cin >> name;` | `in.next()` |

> **Note:** Sabse bada `int` 2147483647 hai, lagbhag 2·10^9. Ticket 10^15 ho sakta hai, yaani 1000000000000000. Ye `int` ke liye bahut bada hai, isliye ticket ko seedha `long long` (C++, C) ya `long` (Java) me padhna hai.

Solution ki shakal ye hai:

```text
READ ticket   (a 64-bit number)
READ name     (a word)
PRINT name, " holds ticket ", ticket
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `482913075561204 Asha` → `Asha holds ticket 482913075561204`

Kyun ye example? Ye pehla sample hai. Ticket me 15 digits hain. Sirf 64-bit dabba ise rakh sakta hai. Naam input me doosra hai par output me pehla.

**Udaharan 2:** `1200 Bhavesh` → `Bhavesh holds ticket 1200`

Kyun ye example? Ye doosra sample hai, chhote ticket ke saath. `int` wala program bhi ise pass kar leta hai. Isliye aisa test type bug nahi pakad sakta.

**Udaharan 3:** `2147483647 Kiran` → `Kiran holds ticket 2147483647`

Kyun ye example? Ticket bilkul sabse bada `int` hai. Ye ab bhi aata hai, isliye `int` wala program yahan bhi pass hota hai.

**Udaharan 4:** `2147483648 Kiran` → `Kiran holds ticket 2147483648`

Kyun ye example? Ye sabse bade `int` se ek zyada hai. Ye sabse chhota input hai jo `int` read ko todta hai. Seema par aur uske theek paar wale tests sabse zyada bugs pakadte hain.

Dry run me hum Udaharan 1 follow karenge, kyunki ye pehla sample hai.

**Observations.**

- Hum **input** ke order me padhte hain (ticket, phir naam) aur **output** ke order me chhaapte hain (naam, phir ticket). Padhne ka order aur chhapne ka order alag cheezein hain.
- `long long` aur `long` lagbhag 9·10^18 tak rakhte hain, 10^15 se bahut zyada.
- JavaScript me `Number` lagbhag 9·10^15 tak ke poore numbers exact rakhta hai, isliye 10^15 safe hai. Python ke `int` ki koi seema nahi.
- Yahan spaces wali koi line nahi hai. Isliye na line read, na getline trap.

### Brute force

Sabse seedha tareeka kabhi number banata hi nahi. Ye line ko text ki tarah padhta hai, space dhoondhta hai, aur line ko 2 tukdon me kaat-ta hai: digits aur naam. Phir unhe ulta chhaapta hai.

```text
text ← the whole line
space ← position of the space in text
digits ← text before space
name ← text after space
PRINT name + " holds ticket " + digits
```

Ye type ke sawaal se bach nikalta hai, kyunki yahan text ki koi size seema nahi. Par ye sach me number padhta nahi. Jaise hi koi sawaal ticket me 1 jodne ko, ya 2 tickets compare karne ko kahe, text kaam ka nahi. Isliye hum ticket ko ek asli number dabbe me chahte hain.

### Optimal

`long long` / `long` padho, phir ek word, phir chhapo:

```text
ticket ← read long long
name ← read word
PRINT name, " holds ticket ", ticket
```

**Ek galat mod: `int` dabba.** Kai learners aadat se likhte hain `int ticket; cin >> ticket >> name;`. `482913075561204` ke liye read fail hota hai. C++11 se, variable ko tab sabse bada `int`, 2147483647, mil jaata hai, aur fail hue read ke baad agla read kuch nahi karta, isliye `name` khaali rehta hai. Program ` holds ticket 2147483647` chhaapta hai: Wrong Answer. Java me `in.nextInt()` `Integer.parseInt` bulata hai, jo na aane wale number par exception phenkta hai. Program ruk jaata hai: Runtime Error. **Sabak: badi value ko seedha bade type me padho.**

**Ek aur galat mod: output ka order reads me copy karna.** Output naam se shuru hota hai, isliye learner likhta hai `cin >> name >> ticket;`. Par input ticket se shuru hota hai. Ab `name` ko digits mil jaate hain, aur number read `Asha` se milta hai aur fail hokar 0 deta hai. Program `482913075561204 holds ticket 0` chhaapta hai. **Sabak: reads input format ke peeche chalte hain, prints output format ke peeche.**

> **Note:** C me `long long` ko `%lld` se padho aur chhapo. `%d` se value galat aa sakti hai, chahe variable ka type sahi ho.

## Code likho

Submit karne se pehle ye check karo:

- Kya ticket `long long` (C++, C) ya `long` (Java) hai, aur Java me `nextLong()` se padha gaya?
- Kya main pehle ticket aur phir naam padh raha hoon, jaisa input me hai?
- Kya main pehle naam aur phir ticket chhaap raha hoon, jaisa output me hai?
- Kya text bilkul ` holds ticket ` hai, dono taraf ek space ke saath?
- C me, kya maine `%lld` use kiya?

[[code-tabs]]

> **Note:** C++ me `to_string(ticket)` number ko text me badalta hai taaki use `+` se joda ja sake. `cout << name << " holds ticket " << ticket;` chhapne se bhi wahi line aati hai.

## Jaancho aur seekho

Chalo pehle sample `482913075561204 Asha` par code ka dry run karte hain.

[[visual:ticket-dry-run]]

| Step | ticket | name | printed |
|---|---|---|---|
| read-ticket | 482913075561204 | – | – |
| read-name | 482913075561204 | `Asha` | – |
| build | 482913075561204 | `Asha` | – |
| print | 482913075561204 | `Asha` | `Asha holds ticket 482913075561204` |

Ab pehli row `int` dabbe ke saath dobara karo. Dabba 2147483647 dikhata hai, asli ticket nahi. Doosri row khaali rehti hai, kyunki fail hua read use rok deta hai. Dono bugs pehli 2 rows me dikh jaate hain.

**Time complexity (samay) kya hai?** O(L), jahan L line ki lambai hai (zyada se zyada 37 characters). Har character ek baar padha aur ek baar chhapa jaata hai.

**Space complexity kya hai?** Naam ke liye O(L); ticket ek 8-byte dabba hai.

**Dilchasp observations.**

- Test `2147483647` `int` ke saath pass hota hai aur `2147483648` fail. Seema se ek kadam aage sab badal jaata hai.
- Ek hi galti par C++ aur Java alag tarah fail hote hain: C++ me galat number, Java me crash.
- Reads ka order aur prints ka order 2 alag faisle hain. Unhe mila dena ek asli bug hai.

**Aam galtiyan.**

- Ticket ko `int` me padhna, ya Java me `nextInt()` use karna.
- Naam pehle padhna kyunki wo pehle chhapta hai.
- C me `long long` ko `%d` se chhapna.
- `holds ticket` me space chhod dena, jaise `Ashaholds ticket`.

**Related problems.** Agar `full-address-line` chhoot gaya ho to wapas jaao. Aage `phone-and-pin-long` me bhi ek value ko 64-bit dabba chahiye.

**Interview follow-up.** Agar ticket me 20 digits ho sakte? Tab `long long` (lagbhag 9·10^18) bhi kaafi nahi. Aap use word ki tarah padhte aur text rakhte, jo bilkul brute force wala idea hai. Ye tab tak chalta hai jab tak aap us par calculation nahi karte.

> **Note:** Input ke har number ke liye, read chunne se pehle uski sabse badi value ko 2147483647 se milao. Agar badi hai, to `long long` / `nextLong()` use karo.

**Badi values ko seedha `long long` / `long` me padho, aur input ke order me padho, chahe chhapna alag order me ho.**
