## Samasya

**Ek dharamshala ke guest register ko har guest ke liye 3 line milti hain: room number, poora naam (spaces ke saath), aur raaton ki ginti. Ye 3 values khud padho aur `Room <r>: <name> for <n> nights` chhapo.**

```text
Input:  204
        Asha Rani Verma
        3
Output: Room 204: Asha Rani Verma for 3 nights
```

Isme koi maths nahi. Har number reads me hi jeeta ya haara jaata hai, aur ek read theek mashhoor jaal ke upar baitha hai.

## Samasya samjho

Starter khaali hai, isliye lesson wali table se shuru karte hain: har value ki ek row, input ke kram me.

| Value | Type (constraints se) | C++ | Java |
|---|---|---|---|
| r | chhota poora number, 1 se 999 | `cin >> r;` | `in.nextInt()` |
| name | spaces wali line, 40 characters tak | `getline(cin >> ws, name);` | `in.nextLine()` |
| n | chhota poora number, 1 se 30 | `cin >> n;` | `in.nextInt()` |

Teen check:

1. **Wahi kram.** Room, phir naam, phir nights. Print bhi isi kram me hai, isliye kuch aage-peeche nahi karna.
2. **Sahi type.** Dono number chhote hain, isliye `int` theek hai.
3. **Shabd ya line?** Naam `Asha Rani Verma` ho sakta hai. Isme spaces hain, isliye ye **line** hai.

**Output.** `Room `, r, `: `, naam, ` for `, n, ` nights`. Shabd hamesha `nights` hai, 1 raat ke liye bhi. Humne abhi `if` nahi seekha, aur register ko iski zaroorat bhi nahi.

> **Note:** Har line wali value se **theek pehle** kya aata hai, ye dekho. Yahan naam ek number ke theek baad aata hai. Yahi wo jagah hai jahan saada line read galat ho jaata hai.

## Hal tak pahuncho

Chalo kuch inputs par padhne wali ungli ke peeche chalte hain.

**Udaharan 1:** `204` / `Asha Rani Verma` / `3` → `Room 204: Asha Rani Verma for 3 nights`

Kyun ye example? Ye pehla sample hai. `cin >> r` ke baad ungli line 1 ke ant wale newline se theek **pehle** khadi hai. Saada `getline(cin, name)` wahan se us newline tak padhta hai: kuch nahi. To name khaali hai. Phir `cin >> n` ko `Asha` milta hai, jo number nahi, isliye read fail hota hai aur n 0 reh jaata hai. Output `Room 204:  for 0 nights` hai. Ek chhoota hua newline **do** values tod deta hai: jaal do baar waar karta hai.

**Udaharan 2:** `17` / `Gurpreet Singh` / `1` → `Room 17: Gurpreet Singh for 1 nights`

Kyun ye example? Ye doosra sample hai. Ye dikhata hai ki 1 ke liye bhi shabd `nights` wahi rehta hai. Isme 2 shabdon ka naam bhi hai, isliye jo program naam ko shabd ki tarah padhta hai use sirf `Gurpreet` milta hai.

**Udaharan 3:** `88` / `Bhola` / `7` → `Room 88: Bhola for 7 nights`

Kyun ye example? 1 shabd ka naam. Shabd read (`cin >> name`) yahan pass ho jaata hai, par saada `getline` phir bhi fail hota hai, kyunki bacha hua newline naam kuch bhi ho, wahan hota hi hai. Alag galat programs alag tests par fail hote hain, isliye tests me dono tarah ke naam chahiye.

**Udaharan 4:** `999` / `Bhagwati Prasad Kishore Lal Pandey Rawat` / `30` → `Room 999: Bhagwati Prasad Kishore Lal Pandey Rawat for 30 nights`

Kyun ye example? Har value apni sabse badi hai: 3 digits, 40 characters aur 30 nights. C me yahi test check karta hai ki array naam, uske newline aur `'\0'` ke liye kaafi bada hai.

**Observations.**

- **Number** read ke baad ungli ek newline se pehle hoti hai. Wahan line read ko pehle use chhodna padta hai.
- **Line** read ke baad ungli agli line ki shuruaat par hoti hai. Wahan number read ko kuch extra nahi chahiye. Isliye line 2 aur line 3 ke beech koi jaal nahi.
- `cin >> ws` spaces aur newlines chhodta hai, phir pehle asli character par rukta hai. Naam kabhi space se shuru nahi hota, isliye naam ka kuch bhi nahi khota.

### Brute force

Sabse seedha tareeka kisi read par bharosa hi nahi karta. Ye poore input ko text ki tarah leta hai aur haath se lines me kaatta hai.

```text
text ← the whole input
lines ← empty list; current ← ""
FOR each character ch of text:
    IF ch is a newline: put current into lines; current ← ""
    ELSE: add ch to current
PRINT "Room ", lines[1], ": ", lines[2], " for ", lines[3], " nights"
```

Ye chalta hai aur isme jaal nahi, kyunki ye kabhi number read aur line read ko milata nahi. Par isko ek loop aur ek list chahiye, aur ye numbers ko text hi rehne deta hai. Agle sawaalon me aap numbers jodoge, aur tab asli number reads chahiye hi honge.

### Optimal

Har value ko uske type wale read se padho, aur line se pehle bacha newline chhodo:

```text
r    ← READ NUMBER                      (line 1)
name ← SKIP spaces and newlines, then READ LINE   (line 2)
n    ← READ NUMBER                      (line 3)
PRINT "Room ", r, ": ", name, " for ", n, " nights"
```

C++ me beech wali line `getline(cin >> ws, name);` hai. Java me hamara `In` dabba ye chhodna pehle se karta hai: `in.nextInt()` ke baad `in.nextLine()` agli line deta hai. Python aur JavaScript me hum line-by-line padhte hain, isliye koi newline peeche chhootta hi nahi.

**Ek galat raasta.** C me wahi jaal alag shakal me aata hai. `scanf("%d", &r)` newline se pehle rukta hai, aur phir `fgets(name, ...)` sirf wahi newline padhta hai. Naam khaali ho jaata hai aur n wala `scanf` naam se takra kar fail hota hai. **Seekh: C me `scanf` aur `fgets` ko mat milao. Har line `fgets` se padho, aur uski line se number `sscanf(buf, "%d", &r)` se nikaalo.**

**Ek aur galat raasta.** Jo learner jaal jaanta hai wo line reads se bachna chahta hai: poore input ko shabdon me split karo aur shabd 2 ko naam maan lo. `Asha Rani Verma` ke liye ye `Asha` deta hai, aur output galat hai. Spaces par split karna wahi spaces mita deta hai jo naam ko chahiye.

> **Note:** Java me `in.next()` shabd read hai, line read nahi. `Asha Rani Verma` ke liye ye `Asha` deta hai; phir `in.nextInt()` ko `Rani` milta hai, `Integer.parseInt` throw karta hai, aur program crash hota hai.

## Code likho

Submit se pehle ye check karo:

- Kya reads room, naam, nights ke kram me hain?
- C++ me, kya naam `getline(cin >> ws, name)` se padha gaya, saade `getline` se nahi?
- C me, kya har line `fgets` se padhi gayi, aur naam ka newline hataya gaya?
- Java me, kya maine naam ke liye `in.nextLine()` use kiya, `in.next()` nahi?
- Kya output me room ke baad `: `, aur ` for ` aur ` nights` ek-ek space ke saath hain?

[[code-tabs]]

> **Note:** Jaal dekhne ka jaldi tareeka hai: testing ke waqt naam ko do `|` nishaanon ke beech chhapo, jaise `|Asha Rani Verma|`. Agar `||` dikhe, to naam khaali hai. Submit se pehle wo test print hata do.

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:register-dry-run]]

| Kadam | r | name | n | ungli kahan hai |
|---|---|---|---|---|
| read r | 204 | – | – | line 1 ke newline se theek pehle |
| skip, read name | 204 | `Asha Rani Verma` | – | line 3 ke `3` par |
| read n | 204 | `Asha Rani Verma` | 3 | `3` ke baad |
| print | 204 | `Asha Rani Verma` | 3 | – |

Ab ise saade `getline` ke saath dohraao. Row 2 khaali naam deti hai, aur ungli abhi bhi `Asha` ke `A` par hai. Row 3 `Asha` ko number ki tarah padhne ki koshish karti hai aur fail hoti hai. C++ me program crash nahi hota; ye shaanti se ek galat line chhaap deta hai.

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 40). Har character ek baar padha aur chhapa jaata hai.

**Space complexity kya hai?** Naam ke liye O(L).

**Dilchasp observations.**

- Jaal naam ke baare me nahi; uske pehle wale number ke baare me hai. 1 shabd ka naam bhi utna hi phansta hai.
- Ek line ki galti agli line ki value me dikh sakti hai. Jab koi number galat dikhe, to usse pehle wala read check karo.
- Java ka `In` aur Python ke line reads jaal ko chhupa dete hain, par C++ aur C nahi.

**Aam galtiyan.**

- `cin >> r` ke theek baad `getline(cin, name)`.
- C me `scanf` ke baad `fgets`.
- Naam ke liye `in.next()` ya spaces par split.
- n = 1 ke liye `night` likhna, ya colon ke baad space bhool jaana.

**Related sawaal.** `title-then-year` se milao, jahan line pehle aati hai aur koi jaal nahi. Phir `marks-from-four-lines` try karo, jisme ek line aur jodne ke liye teen numbers hain.

**Interview follow-up.** Agar line 1 me do number hote, room aur floor, aur line 2 me naam? Ilaaj wahi hai: line 1 ke aakhri number ke baad, line padhne se pehle newline chhodo. `cin >> ws` ko farak nahi padta ki usse pehle kitne number aaye.

> **Note:** Ise niyam bana lo: C++ me har `getline` jo kisi `cin >>` ke baad aata hai, `getline(cin >> ws, ...)` ban jaata hai. Jab bacha newline na ho tab bhi ye nuksaan nahi karta, bas line kabhi space se shuru na hoti ho.

**Number read ke baad, line padhne se pehle bacha newline chhodo: C++ me `getline(cin >> ws, name)`, C me `fgets` aur `sscanf`.**
