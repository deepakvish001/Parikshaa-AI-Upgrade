## Samasya

**Ek opening hour `o`, ek closing hour `c` aur ek hour `t`, har ek 0 se 23 tak, aur `o ≠ c`. Shop `o` se lekar, `c` ko shaamil kiye bina, uske pehle tak khuli hai, aur wo midnight ke paar bhi khuli reh sakti hai. `OPEN` ya `CLOSED` chhapo.**

```text
Input:  22 6 3
Output: OPEN
```

Jo shop 9 baje khulti hai aur 21 baje band hoti hai, uske liye "khuli" ek seedhi range hai: `9 <= t && t < 21`. Mod hai raat wali shop. Jo shop 22 se 6 tak khuli hai, wo der raat **ya** subah subah khuli hai, yaani clock ke 2 tukde, 1 nahi. Isliye poore rule ki 2 shakalein hain, `||` se judi hui, aur raat wali shakal ke andar ek aur `||` hai. Brackets sahi lagana hi is problem ka poora sabak hai.

## Samasya samjho

**Input.** Ek line me 3 poore numbers `o c t`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kya hour `c` khula hai? **Nahi.** Shop hour `c` ki shuruaat me band hoti hai, isliye `t == c` hamesha `CLOSED` hai.
- Kya hour `o` khula hai? **Haan.** Shop hour `o` ki shuruaat me khulti hai, isliye `t == o` hamesha `OPEN` hai.
- Kya `o` `c` se bada ho sakta hai? **Haan.** Wo raat wali shop hai. `o = 22` aur `c = 6` ke liye khule hours 22, 23, 0, 1, 2, 3, 4 aur 5 hain.
- Kya `o` aur `c` barabar ho sakte hain? **Nahi**, statement ise mana karta hai, isliye humein kabhi "poore din khuli" ya "poore din band" ka andaaza nahi lagana.

**Output.** Ek shabd: `OPEN` ya `CLOSED`, capital letters me.

**Process.** Decide karo ki shop ki kaunsi shakal hai, phir `t` ko us shakal se check karo.

> **Note:** "`o` se lekar, `c` ko shaamil kiye bina" ek half-open range hai: `o <= t && t < c`. Ek end par `<=` hai aur doosre par `<`. Statement 2 baar padho taaki dikhe kaunsa end kaunsa hai.

## Hal tak pahuncho

Chalo kuch shops haath se check karte hain. Ek ghadi banao, ya bas 0 se 23 tak ek line, aur khule hours ko shade karo.

**Udaharan 1:** `9 21 21` → `CLOSED`

Kyun ye example? Ye pehla sample hai. Hour bilkul closing hour hai. Shop hour 21 ki shuruaat me band hoti hai, isliye band hai. `t <= c` wala code yahan `OPEN` chhapta hai.

**Udaharan 2:** `22 6 3` → `OPEN`

Kyun ye example? Ye doosra sample hai. Shop 22 baje khulti hai aur agli subah 6 baje band hoti hai. Raat ke 3 baje wo khuli hai. Jo code sirf din wali range jaanta hai, wo `22 <= 3` poochhta hai, false paata hai, aur galti se `CLOSED` kehta hai.

**Udaharan 3:** `22 6 12` → `CLOSED`

Kyun ye example? Wahi raat wali shop, dopahar 12 baje. Ab `t` na der raat hai (`t >= 22` false hai) na subah subah (`t < 6` false hai). Raat wale rule ke dono hisse fail hote hain, isliye shop band hai.

**Udaharan 4:** `6 22 5` → `CLOSED`

Kyun ye example? Din wali shop, khulne se 1 ghanta pehle. Ye wo case hai jo gayab brackets ko pakadta hai, jaisa neeche doosra galat mod dikhata hai.

**Observations.**

- Din wali shop (`o < c`): tabhi khuli jab `o <= t && t < c`.
- Raat wali shop (`o > c`): `o` se 23 tak khuli, **ya** 0 se `c - 1` tak. Isliye `t >= o || t < c`.
- Shop ek shakal ki hoti hai ya doosri ki, dono ki kabhi nahi. Isliye poora rule hai (din wali shakal aur uski range) `||` (raat wali shakal aur uske 2 tukde).
- Har shakal ko apna `o < c` ya `o > c` hissa chahiye. Uske bina raat wala rule din wali shops ke liye bhi chal jaata.

### Brute force

Chowkidaar ki tarah ghadi par chalo. Hour `o` se shuru karo, 1 ghanta ek baar me badho, aur 23 ke baad waapas 0 par aao, jab tak `c` na aa jaaye. Har guzra hour jama karo. Shop `t` par khuli hai agar `t` jama hua:

```text
h ← o
open_hours ← empty
WHILE h ≠ c:
    add h to open_hours
    h ← (h + 1) % 24
IF t in open_hours: PRINT "OPEN"
ELSE: PRINT "CLOSED"
```

Ye statement ko karke dikhana hai, isliye ye bahut accha checker hai. Par isme loop chahiye, jo course me baad me aata hai. Abhi ke liye 1 line wala rule hi likhna hai.

### Optimal

```text
READ o, c, t
day_open   ← o < c AND o <= t AND t < c
night_open ← o > c AND (t >= o OR t < c)
IF day_open OR night_open:
    PRINT "OPEN"
ELSE:
    PRINT "CLOSED"
```

**Ek galat mod: midnight bhool jaana.** Sirf `o <= t && t < c` likhna har din wali shop ke liye chalta hai. Ye har raat wali shop par fail hota hai, kyunki `o > c` hone par `o <= t && t < c` kabhi true nahi hota. Sample 2 `CLOSED` chhapta hai.

**Ek aur galat mod: brackets hata dena.** `... || o > c && t >= o || t < c` likhna lagbhag same dikhta hai. Par `&&` `||` se pehle hota hai, isliye computer ise `... || (o > c && t >= o) || t < c` padhta hai. Ab `t < c` akela khada hai. `6 22 5` ke liye `5 < 22` true hai, aur din wali shop khulne se pehle hi galti se `OPEN` ho jaati hai.

**Teesra galat mod: raat wale rule ke andar `&&`.** `o > c && t >= o && t < c` likhna aisa hour maangta hai jo ek hi waqt me kam se kam 22 **aur** 6 se kam ho. Aisa koi hour nahi, isliye raat wali shops kabhi khuli nahi hoti.

> **Note:** Jab tum `&&` aur `||` milao, to har group ke charon taraf brackets lagao, chahe order pata ho. Brackets ka koi kharcha nahi, aur wo padhne wale ko, aur tumhe, bilkul dikhate hain ki tumhara matlab kya tha.

## Code likho

Submit se pehle ye check karo:

- Kya din wala hissa `o <= t` aur `t < c` use karta hai, closing end par `<` ke saath?
- Kya raat wale hisse me `t >= o || t < c` ke charon taraf brackets hain?
- Kya har hissa apne `o < c` ya `o > c` se shuru hota hai?
- Kya 2 hisse `||` se jude hain?
- Kya tum `OPEN` aur `CLOSED` capital letters me chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `9 21 21`, par dry-run karte hain.

[[visual:shop-dry-run]]

| Step | o | c | t | day_open | night_open | ans |
|---|---|---|---|---|---|---|
| read | 9 | 21 | 21 | – | – | – |
| day | 9 | 21 | 21 | false | – | – |
| night | 9 | 21 | 21 | false | false | – |
| check | 9 | 21 | 21 | false | false | CLOSED |

`day_open` false hai kyunki `t < c` poochhta hai 21 < 21. `night_open` turant false hai, kyunki `o > c` false hai aur short-circuit bracket ko chhod deta hai. Phir `CLOSED` chhapta hai.

**Time complexity (samay) kya hai?** O(1): kuch comparisons, input kuch bhi ho. Brute force zyada se zyada 23 hours chalta hai, jo bhi O(1) hai, par wo kaafi zyada kaam karta hai.

**Space complexity kya hai?** O(1): 3 numbers aur 2 `bool` boxes. Brute force 23 tak hours ka ek set rakhta hai.

**Dilchasp observations.**

- Raat wala rule ek din wali range ka NOT hai. Raat wali shop ke liye band hone ka matlab hai `c <= t && t < o`, aur De Morgan ke law se iska NOT hai `t < c || t >= o`.
- Yahi idea har ghoomne wali cheez par chalta hai: hospital ki night shift, ek train jo 23 baje chalti hai aur 5 baje pahunchti hai, ya ek hafte ka bazaar jo Saturday se Monday tak lagta hai.
- Short-circuit rule ko sasta banata hai. Din wali shop ke liye raat wala hissa `o > c` par hi ruk jaata hai.

**Aam galtiyan.**

- Raat wali shakal bhool jaana.
- Closing hour ko khula ginna (`t <= c`).
- Raat wale tukdon ke charon taraf ke brackets hata dena.
- 2 raat wale tukdon ke beech `&&` likhna.
- `o < c` ya `o > c` chhod dena, jisse ek rule galat tarah ki shop ke liye chal jaata hai.

> **Note:** Dono shakalon ko saare tez kono par test karo: `t` `o` ke barabar, `t` `c` ke barabar, `o` se 1 ghanta pehle, aur raat wali shop ke liye midnight ke dono taraf hours 23 aur 0.

**Related problems.** `point-in-rectangle` apna jawab `&&` aur `||` se judi ranges se banata hai. `valid-date-check` bahut saare `||` hisson ko ek `&&` ke saath milata hai, phir se aise brackets ke saath jo zaroori hain.

**Interview follow-up.** Kya tum ise 2 shakalon ke bina likh sakte ho? Haan, `%` ke saath. Gino ki `t` khulne ke kitne ghante baad hai: `(t - o + 24) % 24`. Shop `(c - o + 24) % 24` ghante khuli rehti hai. Wo abhi khuli hai jab pehla number doosre se chhota ho. `+ 24` numbers ko negative hone se bachata hai.

**Jo range midnight ke paar ghoom sakti hai, uske liye har shakal ka ek rule likho, har ek ko `o < c` ya `o > c` se guard karo, unhe `||` se jodo, aur har group par brackets lagao.**
