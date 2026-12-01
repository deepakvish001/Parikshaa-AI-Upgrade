## Samasya

**Aapko 24-hour time `h m` milta hai (0 ≤ h ≤ 23, 0 ≤ m ≤ 59). Use 12-hour ghadi par `hh:mm AM` ya `hh:mm PM` form me chhapo, ghante aur minute ke liye 2 digits ke saath. Ghanta 0 12 AM hai aur ghanta 12 12 PM hai.**

```text
Input:  19 5
Output: 07:05 PM
```

Ye chapter ka sabse bada problem hai. Isme 1 nahi, 4 chhote faisle chahiye: ghanta 0 theek karo, AM ya PM chuno, ghante ki padding, minute ki padding. Har faisle ko apna chhota `if` block milta hai. Seekhne wali skill ye hai ki blocks alag rakho, aur har ek ko ek hi kaam do.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `h` aur `m`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kaun se ghante AM hain? 0 se 11. Kaun se PM? 12 se 23. Yaani dopahar, ghanta 12, pehle se PM hai.
- Ghanta 0 kaisa dikhta hai? 00 nahi. 12-hour ghadi par ye 12 hai, isliye `0 30` `12:30 AM` hai.
- Ghanta 13 kaisa dikhta hai? 13 % 12 = 1, isliye `01 PM`.
- Kya minute 0 ho sakta hai? **Haan.** Wo `00` dikhta hai.

**Output.** Ek line bilkul `hh:mm AM` ya `hh:mm PM` shape me: 2 digits, ek colon, 2 digits, ek space, phir 2 capital letters.

**Process.** Ghante ko 12-hour ghante me badlo. Din ka hissa tay karo. Dono numbers 2 digits me likho. Tukde jodo.

> **Note:** 12-hour ghadi par ghante 12, 1, 2, ..., 11 chalte hain. Koi ghanta 0 nahi hai. `h % 12` 0, 1, 2, ..., 11 deta hai, jo lagbhag sahi hai. Sirf 0 ko 12 me badalna hai.

## Hal tak pahuncho

Chalo kuch times haath se badalte hain.

**Udaharan 1:** `19 5` → `07:05 PM`

Kyun ye example? Ye pehla sample hai. 19 % 12 = 7. 19 12 se kam nahi, isliye PM. 7 aur 5 dono me 1 digit hai, isliye dono ke aage 0 lagta hai.

**Udaharan 2:** `0 30` → `12:30 AM`

Kyun ye example? Ye doosra sample hai, aur aadhi raat wala ghanta. 0 % 12 = 0, jise 12 dikhana hai. 0 12 se kam hai, isliye AM.

**Udaharan 3:** `12 15` → `12:15 PM`

Kyun ye example? Dopahar wala ghanta. 12 % 12 = 0, jo phir se 12 banta hai. Par is baar PM hai, kyunki 12 12 se kam nahi. Jo program AM ke liye `h <= 12` test karta hai, wo ise galat karta hai.

**Udaharan 4:** `13 1` → `01:01 PM`

Kyun ye example? Dopahar ke baad pehla ghanta. Ye dikhata hai ki 13 1 banta hai, aur 1-digit minute ko bhi 0 chahiye.

**Observations.**

- 12-hour ghanta `h % 12` hai, ek fix ke saath: 0 12 banta hai. Wo fix ek saadha `if` hai.
- AM ya PM sirf `h` par tika hai, 24-hour ghanta: `h < 12` matlab AM. Ye ek `if`/`else` hai.
- Har number ko aage 0 chahiye jab wo 10 se kam ho. Ye ghante ke liye ek saadha `if` aur minute ke liye ek.
- In 4 blocks me se koi bhi doosre ki branch par nirbhar nahi. Ye ek ke baad ek chalte hain.

### Brute force

Ek shortcut jisme koi `if` nahi chahiye, par 2 tricks use hoti hain jo shayad aapko na soojhein:

```text
READ h, m
h12  ← (h + 11) % 12 + 1
part ← "AM" if h / 12 is 0, else "PM"
PRINT h12 and m with 2 digits each, then part
```

Formula 0 ko (0 + 11) % 12 + 1 = 12 me, 12 ko 23 % 12 + 1 = 12 me, aur 13 ko 24 % 12 + 1 = 1 me badalta hai. Padding `%02d` jaise format se aati hai, jo kam se kam 2 digits aage zeros ke saath chhapta hai. Ye sahi hai, par har trick dhyaan se check karni padti hai, aur ye soch ko chhupa deta hai. `if` wale version ke liye ye accha checker hai.

### Optimal

```text
READ h, m
h12 ← h % 12
IF h12 == 0:
    h12 ← 12
IF h < 12:
    part ← "AM"
ELSE:
    part ← "PM"
IF h12 < 10: put "0" before h12
IF m < 10:   put "0" before m
PRINT hh ":" mm " " part
```

Pehle sample par: h12 = 7, ye 0 nahi, isliye waisa hi rehta hai. 19 12 se kam nahi, isliye part PM hai. 7 10 se kam hai, isliye hh `07` hai. 5 10 se kam hai, isliye mm `05` hai. Output `07:05 PM` hai.

**Ek galat mod: 0 ka fix nahi.** `h12 = h % 12` aur bas. Ye 19, 7, 15 aur zyadatar ghanton ke liye chalta hai. Ye ghante 0 aur 12 par fail hota hai, jo `00:30 AM` aur `00:15 PM` chhapte hain. Yahi 2 ghante 12-hour ghadi ko khaas banate hain.

**Ek galat mod: AM ke liye `h <= 12`.** Ye natural lagta hai, kyunki logon ke dimaag me "12" AM wali list me hota hai. Par rule kehta hai 12 PM hai. `12 15` ke liye ye `12:15 AM` chhapta hai, jo aadhi raat ke baad sava baje hai, dopahar nahi. Shaadi ke card par ye badi galti hai.

> **Note:** AM ya PM `h` se test karo, asli ghante se, `h12` se nahi. Fix ke baad `h12` aadhi raat aur dopahar dono ke liye 12 hai, isliye wo dono ko alag nahi kar sakta.

**Ek galat mod: padding nahi.** `h12` aur `m` ko seedha chhapne se `7:5 PM` aata hai. Judge exact text compare karta hai, isliye ye galat hai, bhale hi insaan ise padh le.

## Code likho

Submit se pehle ye check karo:

- Kya ghanta 0 12 chhapta hai, aur ghanta 12 bhi 12?
- Kya AM ya PM `h < 12` se tay hota hai, `h` se, `h12` se nahi?
- Kya 10 se kam har number ke aage `0` lagta hai, khud 0 ke bhi?
- Kya `AM` ya `PM` se pehle bilkul ek space hai, aur colon ke aas-paas koi nahi?
- Kya maine `0 30`, `12 15` aur `19 5` test kiye?

[[code-tabs]]

C++ me reference `0` aur numbers tukda-tukda chhapta hai. Python, Java aur JavaScript me ye pehle text banata hai. Dono shapes wahi 4 `if` blocks use karte hain.

## Jaancho aur seekho

Chalo code ko sample `19 5` par dry-run karte hain.

[[visual:clock-dry-run]]

| Step | h | m | h12 | part | hh | mm |
|---|---|---|---|---|---|---|
| read | 19 | 5 | – | – | – | – |
| h12 | 19 | 5 | 7 | – | – | – |
| part | 19 | 5 | 7 | PM | – | – |
| hh | 19 | 5 | 7 | PM | 07 | – |
| mm | 19 | 5 | 7 | PM | 07 | 05 |

Phir `07:05 PM` chhapta hai. Fix `h12 = 12` yahan nahi chalta, kyunki 7 0 nahi hai.

**Time complexity (samay) kya hai?** O(1). Kisi bhi time ke liye fixed steps. Brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): kuch numbers aur text ke chhote tukde.

**Dilchasp observations.**

- Sirf 24 × 60 = 1440 inputs ho sakte hain. Program ko sab par check kiya ja sakta hai, aur tests har kism ko pehle se cover karte hain.
- Card par ghanta din me bilkul 2 baar 12 hota hai, ghante 0 aur 12 par.
- Text hamesha 8 characters lamba hota hai: 2 + 1 + 2 + 1 + 2.

**Aam galtiyan.**

- Ghanta 0 `00` chhapna.
- Dopahar ko AM chhapna.
- Zeros gayab: `7:5 PM`.
- Space gayab, `07:05PM`, ya colon ke aas-paas space.

> **Note:** Jab ek output ko kai chhote faisle chahiye, to har faisle ke liye ek `if` block likho, aur har block ka special input test karo. Yahan wo ghanta 0, ghanta 12, 1-digit ghanta aur 1-digit minute hain.

**Related problems.** `atm-withdraw-check` me ek hi faisla hai jiski boundary barabari par hai. `compare-two-fractions` cross-multiply karke ek `if` se 2 fractions compare karta hai.

**Interview follow-up.** Ulta kaise badloge, `07:05 PM` se `19 5`? Wahi 2 special cases ulte chahiye: 12 AM 0 banta hai, aur 12 PM 12 hi rehta hai. Baaki har PM ghante me 12 juda jaata hai.

**Har chhote faisle ko apna `if` block do, aur special ghante 0 aur 12 test karo.**
