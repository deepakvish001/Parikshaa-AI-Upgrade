## Samasya

**Paani ka level `L` hai aur danger mark `D` hai (dono 0 se 10^6 tak). Agar `L > D`, to `ALERT` aur phir `L - D` chhapo. Warna `SAFE` aur phir `D - L` chhapo. Har ek apni line par.**

```text
Input:  5230 5100
Output: ALERT
        130
```

Pichhle problems me har branch 1 kaam karti thi. Yahan har branch 2 kaam karti hai: ek shabd chhapti hai, aur ek number chhapti hai. Isliye ye problem asal me **blocks** ke baare me hai: kaunsi lines `if` ki hain, kaunsi `else` ki, aur braces `{ }` kya karte hain.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `L` aur `D`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Agar `L` `D` ke barabar ho to? Paani mark **par** hai, uske upar nahi. Rule kehta hai "upar", isliye jawab `SAFE` hai, 0 centimetre baaki ke saath.
- Kya koi number 0 ho sakta hai? **Haan.** Level 0 ka matlab gauge sookha hai. 0 par mark ajeeb hai, par allowed hai.
- Kya doosri line negative ho sakti hai? **Nahi.** Hum hamesha bade number me se chhota ghataate hain.
- Kya `int` kaafi hai? **Haan.** Gap zyada se zyada 10^6 hai.

**Output.** Bilkul 2 lines: ek shabd, phir ek poora number.

**Process.** `L` ko `D` se compare karo. Agar paani upar hai, to alert do aur batao kitna upar. Warna batao ki safe hai aur kitni jagah baaki hai.

> **Note:** Barabari `L == D` yahan sabse zaroori test hai. Statement ka shabd "upar" hai, jo `>` hai. Agar wo "par ya upar" kehta, to `>=` hota. Ek character barabar wale case ka jawab tay karta hai.

## Hal tak pahuncho

Chalo kuch gauges haath se padhte hain.

**Udaharan 1:** `5230 5100` → `ALERT`, `130`

Kyun ye example? Ye pehla sample hai. 5230 5100 se upar hai, isliye `if` block chalta hai. Uski dono lines chalti hain: shabd `ALERT` hai, aur gap 5230 - 5100 = 130 hai.

**Udaharan 2:** `4870 5100` → `SAFE`, `230`

Kyun ye example? Ye doosra sample hai. 4870 5100 se neeche hai, isliye `else` block chalta hai. Ab gap `D - L` = 230 hai. Agar hum yahan `L - D` rakhte, to -230 chhapta.

**Udaharan 3:** `5100 5100` → `SAFE`, `0`

Kyun ye example? Ye barabari hai. `5100 > 5100` false hai, isliye `else` block chalta hai aur `SAFE` aur 0 chhapta hai. `>=` wala program yahan `ALERT` aur 0 chhapta hai: aadhi raat ko jhootha alarm.

**Udaharan 4:** `5101 5100` → `ALERT`, `1`

Kyun ye example? Bas 1 centimetre upar. Shabd `SAFE` se `ALERT` ho jaata hai. Udaharan 3 ke saath milkar, ye boundary ko dono taraf se pakad leta hai.

**Observations.**

- Ek condition hai: `L > D`.
- Har branch me 2 lines ka kaam hai. Dono lines us branch ke braces ke andar honi chahiye.
- 2 branches me subtraction alag hai, isliye number kabhi negative nahi hota.

### Brute force

2 alag sawaal poochho, aur gap ka sign `abs` ko theek karne do:

```text
READ L, D
IF L > D:
    PRINT "ALERT"
IF L <= D:
    PRINT "SAFE"
PRINT abs(L - D)
```

2 conditions ek doosre ki ulti hain, isliye bilkul ek shabd chhapta hai. Ye chalta hai, par aapko 2 conditions ko saath-saath sahi rakhna padta hai. Agar ek badlo aur doosri bhool jao, to dono shabd ya koi shabd nahi chhap sakta. `if`/`else` zyada safe hai, kyunki design se hi bilkul ek block chalta hai.

### Optimal

```text
READ L, D
IF L > D:
    word ← "ALERT"
    gap  ← L − D
ELSE:
    word ← "SAFE"
    gap  ← D − L
PRINT word
PRINT gap
```

Pehle sample par `5230 > 5100` true hai, isliye word `ALERT` hai aur gap 130. Doosre par condition false hai, isliye word `SAFE` hai aur gap 5100 - 4870 = 230.

**Ek galat mod: braces nahi.** C++ aur Java me jab block me 1 line ho to braces hataane ki ijaazat hai. Ye code dekho:

```text
string word = "SAFE";
int gap = D - L;
if (L > D)
    word = "ALERT";
    gap = L - D;
```

Indentation kehta hai ki dono lines andar hain. Compiler indentation nahi padhta. Sirf `if (...)` ke turant baad wali line `if` ki hai. Line `gap = L - D;` har baar chalti hai. `4870 5100` ke liye ye `SAFE` aur phir -230 chhapta hai.

> **Note:** Hamesha braces likho, 1 line ke liye bhi. Tab baad me doosri line jodne se program nahi tootega. Is course ka yahi rule hai.

**Ek aur galat mod.** `L >= D`. Ye dono samples pass kar leta hai, kyunki koi sample barabari nahi hai. Ye sirf `5100 5100` par fail hota hai. Isi liye barabari tests me hai.

**Ek chhota galat mod.** `ALERT` branch me bhi `D - L` chhapna. Copy-paste se ye aasaan ho jaata hai. Pehle sample ka output -130 aata hai. Agar koi number "kabhi negative nahi ho sakta", to har branch me use check karo.

## Code likho

Submit se pehle ye check karo:

- Kya condition `L > D` hai, `L >= D` nahi?
- Kya har branch ki dono lines `{ }` ke andar hain?
- Kya gap `if` block me `L - D` aur `else` block me `D - L` hai?
- Kya shabd `ALERT` aur `SAFE` capital letters me hain?
- Kya har input bilkul 2 lines chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `5230 5100` par dry-run karte hain.

[[visual:water-alert-dry-run]]

| Step | L | D | word | gap |
|---|---|---|---|---|
| read | 5230 | 5100 | – | – |
| check | 5230 | 5100 | – | – |
| alert | 5230 | 5100 | ALERT | 130 |

Phir `ALERT` aur `130` chhapte hain. Is input ke liye `else` block kabhi nahi chalta.

**Time complexity (samay) kya hai?** O(1). Ek comparison, ek subtraction, 2 prints. Brute force bhi O(1) hai, 2 comparisons ke saath.

**Space complexity kya hai?** O(1): 2 numbers, ek shabd aur ek gap.

**Dilchasp observations.**

- Doosri line hamesha `abs(L - D)` hai. `if` sirf shabd tay karta hai; gap `abs` se bhi aa sakta tha.
- `L D` aur `D L` ke output me number wahi hai par, barabari ko chhodkar, shabd ulte hain.
- Jab `L` `D` ke barabar ho, `L - D` aur `D - L` dono 0 hain, isliye gap kisi bhi branch me sahi hai. Sirf shabd galat ho sakta hai.

**Aam galtiyan.**

- `>` ki jagah `>=`, jo barabari ko alert bana deta hai.
- Braces gayab, jisse ek branch ke liye bani line har baar chalti hai.
- Dono branches me ek hi subtraction, jo negative gap chhapta hai.
- `ALERT` aur number 2 lines ki jagah ek hi line par.

> **Note:** Jab branch 1 se zyada kaam kare, to har branch ko ek baar aur boundary ko ek baar test karo. Yahan iska matlab ek `ALERT` case, ek `SAFE` case, aur barabari.

**Related problems.** `bus-fare-child` default value badalne ke liye ek saadha `if` use karta hai. `last-digit-same` `abs` aur `%` se chhoti si theek-thaak ke baad 2 numbers compare karta hai.

**Interview follow-up.** Teesra level `WATCH` kaise jodoge, mark se 100 centimetre neeche tak ke paani ke liye? Pehle faisle ke baad doosra faisla chahiye. Is chapter me `else` block ke andar nested `if` ye kar sakta hai. Agla chapter `else if` chains dikhata hai, jo ise saaf banati hain.

**Branch ki har line uske braces ke andar rakho, aur barabari test karo.**
