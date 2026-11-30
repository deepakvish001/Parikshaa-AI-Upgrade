## Samasya

**Ek poora number `n` padho, 1 se 100000 tak. Uska pahada 1 se 10 tak chhapo: 10 lines, har ek `n x i = n*i` ke roop me, `x` aur `=` ke dono taraf ek-ek space ke saath.**

```text
Input:  7
Output: 7 x 1 = 7
        7 x 2 = 14
        ...
        7 x 10 = 70
```

Yahan rounds ki ginti tay hai: hamesha 10. Test se test jo badalta hai wo har line ke andar ka number `n` hai. Isliye loop counter `i`, `n` nahi hai. Wo ek alag variable hai jo 1 se 10 tak chalta hai, jabki `n` poore samay wahi rehta hai. Kaam ka doosra aadha hissa hai har line ko bilkul sahi shakal me chhapna.

## Samasya samjho

**Input.** Ek poora number `n`, wo pahada jo Kanha bolna chahta hai. Starter ne use pehle se `n` naam ke `int` me padh liya hai.

- Kya `n` 1 ho sakta hai? **Haan.** 1 ka pahada `1 x 1 = 1` se `1 x 10 = 10` tak hai.
- Kya `n` 100000 ho sakta hai? **Haan.** Aakhri line `100000 x 10 = 1000000` hai. Ye aaram se `int` me aata hai.
- Kya lines ki ginti `n` par tiki hai? **Nahi.** Hamesha 10 lines hoti hain.

**Output.** Bilkul 10 lines. Line `i` me hai `n`, ek space, chhota letter `x`, ek space, `i`, ek space, `=`, ek space, aur guna `n * i`.

**Process.** `i` ko 1 par shuru karo. Jab tak `i` zyada se zyada 10 hai, `i` wali line chhapo, phir `i` ko 1 bada karo.

> **Note:** Har line ka letter chhota `x` hai, na `*` aur na capital `X`. Judge tumhara output letter by letter milata hai, isliye `7 * 1 = 7` ya `7 X 1 = 7` galat jawab hai.

## Hal tak pahuncho

Chalo kuch pahade zor se bolte hain, jaise Dadi Kanha se practice karwati hain.

**Udaharan 1:** `7` → `7 x 1 = 7` … `7 x 10 = 70`

Kyun ye example? Ye pehla sample hai. Ye poori shakal dikhata hai: 10 lines, counter 1 se 10 tak, aur har line me `n` 7 hi rehta hai.

**Udaharan 2:** `1` → `1 x 1 = 1` … `1 x 10 = 10`

Kyun ye example? Ye sabse chhota input hai. Yahan har line par guna counter ke barabar hai, isliye aasaani se dikhta hai ki counter galat jagah se shuru ya khatam to nahi hua.

**Udaharan 3:** `100000` → … `100000 x 10 = 1000000`

Kyun ye example? Ye sabse bada input hai, aur sabse bada guna deta hai. 1000000, 2147483647 se bahut neeche hai, isliye `int` surakshit hai. Code likhne se pehle ye hamesha check karna chahiye.

**Udaharan 4:** `12` → `12 x 1 = 12` … `12 x 10 = 120`

Kyun ye example? Ye doosra sample hai. Aakhri line wahi hai jo `i < 10` wala loop bhool jaata hai. Agar tumhara output `12 x 9 = 108` par khatam ho, to condition off by one hai.

**Observations.**

- Counter 1 se shuru hota hai, kyunki pehli line `n x 1` hai.
- Aakhri line `n x 10` hai, isliye `i` ke 10 hone par bhi loop chalna chahiye. Condition `i <= 10` hai.
- Loop ke andar `n` nahi badalna chahiye. Sirf `i` badalta hai.
- Guna har line me nayi tarah `n * i` se banta hai. Use store karne ki zaroorat nahi.

### Brute force

Bachcha aksar pahada guna se nahi, jod se banata hai: 7, phir 7 + 7 = 14, phir 14 + 7 = 21.

```text
READ n
value ← 0
i ← 1
WHILE i <= 10:
    value ← value + n
    PRINT n, "x", i, "=", value
    i ← i + 1
```

Round `i` ke baad `value` me `n` ko `i` baar joda hua hai, yaani `n * i`. Ye sahi hai, aur ye accha check hai ki tum samajhte ho pahada kya hai. Par isme ek aur variable chahiye jo sahi value se shuru ho.

### Optimal

Har line me seedha guna karo:

```text
READ n
i ← 1
WHILE i <= 10:
    PRINT n, "x", i, "=", n * i
    i ← i + 1
```

Dono tareeke 10 round karte hain. Doosre me ek variable kam hai, isliye galti ki ek jagah kam hai.

**Ek galat mod: `i < 10`.** "10 tak" ko `i < 10` type karna aasaan hai. Par tab, jab `i` 10 hai, check `10 < 10` false hai, aur aakhri line kabhi nahi chhapti. Output me 9 lines hain, `n x 1` se `n x 9` tak. Ek nazar me ye poora dikhta hai, aur yahi is bug ko khatarnak banata hai.

**Ek aur galat mod: 0 se shuru karna.** Kuch learners aadat se har counter 0 se shuru karte hain. `i = 0` aur `i < 10` ke saath loop pehle `7 x 0 = 0` chhapta hai aur `7 x 9 = 63` par rukta hai. Lines ab bhi 10 hain, par pehli line pahade ka hissa nahi, aur aakhri line gayab hai.

> **Note:** Kisi bhi counting loop ko check karne ka jhatpat tareeka: `i` ki pehli value aur wo aakhri value likho jiske liye body chalti hai. Yahan wo 1 aur 10 honi chahiye. Gino: 10 - 1 + 1 = 10 round.

## Code likho

Submit se pehle ye check karo:

- Kya `i` 1 se shuru hota hai?
- Kya condition `i <= 10` hai, `i < 10` nahi?
- Kya loop ke andar `i` 1 se badhta hai?
- Kya loop ke andar `n` wahi rehta hai?
- Kya har line bilkul `n x i = n*i` hai, chhote `x` aur ek-ek space ke saath?
- Kya har line newline se khatam hoti hai, taaki 10 alag lines banein?

[[code-tabs]]

C me poori line 3 `%d` wale ek `printf` me aa jaati hai. Python me `print(n, "x", i, "=", n * i)` bhi ek-ek space deta, kyunki `print` apne tukdon ke beech ek space daalta hai. Python tab iski jagah `str` tukde jodta hai, taaki tumhara chhapa har space saaf dikhe.

## Jaancho aur seekho

Chalo code ko pehle sample, `7`, par dry-run karte hain.

[[visual:table-dry-run]]

| i | i <= 10? | chhapi line |
|---|---|---|
| 1 | haan | `7 x 1 = 7` |
| 2 | haan | `7 x 2 = 14` |
| 3 | haan | `7 x 3 = 21` |
| … | haan | … |
| 10 | haan | `7 x 10 = 70` |
| 11 | nahi | loop khatam |

Body `i` = 1 se 10 tak chalti hai, isliye bilkul 10 lines chhapti hain. Check 11 baar chalta hai: 10 baar haan kehta hai, aur ek baar nahi.

**Time complexity (samay) kya hai?** O(1): hamesha 10 round, `n` kuch bhi ho. `n` ka size kaam nahi badalta.

**Space complexity kya hai?** O(1): bas `n` aur `i`.

**Dilchasp observations.**

- Loop ki condition uski body se ek baar zyada jaanchi jaati hai. Aakhri jaanch wahi hai jo rukne ko kehti hai.
- Counter aur data alag cheezein hain. Yahan `i` rounds ginta hai, aur `n` data hai. Aage ke bahut se loops me yahi bantwara hota hai.
- Har guna apne upar wale se `n` zyada hai. Brute force bilkul isi baat ko use karta hai.

**Aam galtiyan.**

- `i < 10` likhna, jisse 10 wali line kho jaati hai.
- `i` ko 0 se shuru karna, jisse `n x 0 = 0` wali line aa jaati hai.
- `n` ko counter bana kar badalna, jisse gune galat ho jaate hain.
- Chhote `x` ki jagah `*` ya `X` likhna.
- Ek space chhodna, jaise `7x1 = 7`, ya ek zyada daal dena.
- `i++` bhoolna, jisse pehli line hamesha chhapti rehti hai aur judge Time Limit Exceeded kehta hai.

> **Note:** Tay ginti ke rounds, jaise 10, wala loop input ke size par nahi tika. Isiliye loop hone ke baad bhi time O(1) hai.

**Related problems.** `countdown-liftoff` bhi har round ek line chhapta hai, par uske rounds ki ginti input se aati hai. `even-numbers-up-to` bahut se numbers ek line par chhapta hai aur unke beech ke spaces sambhalta hai.

**Interview follow-up.** 10 ki jagah `m` tak pahada kaise chhapoge, jahan `m` input se padha jaaye? Sirf condition badalti hai, `i <= m`. Phir size ke baare me socho: agar `n` aur `m` dono 100000 tak ja sakein, to guna 10^10 tak pahunchta hai, aur line ko `long long` / `long` chahiye.

**Ek alag counter rakho jo 1 se shuru ho aur `i <= 10` tak chale, `n` ko tay rakho, aur har line bilkul usi shakal me chhapo jo sawaal maangta hai.**
