## Samasya

**Jayesh ke paas `T` pumps ka pressure log hai (1 ≤ T ≤ 10^4). Pump `i` ki `n` readings hain (1 ≤ n ≤ 2 × 10^5), har ek 1 se 10^9 tak. Saare pumps ke `n` ka sum zyada se zyada 2 × 10^5 hai. Har pump ke liye 1000 se upar wali pehli reading ki position chhapo, 1 se ginte hue, ya agar koi nahi to `0`.**

```text
Input:  3
        4
        200 1500 300 900
        3
        999 1000 1001
        2
        5 6
Output: 2
        3
        0
```

Ye is chapter ki sabse zaroori problem hai. Ek case ka jawab jaldi pata chal sakta hai, par case tab tak khatam nahi hota jab tak uske saare numbers padhe na jaayein. Bahut jaldi padhna band karo, aur agla case galat jagah se shuru hota hai.

## Samasya samjho

**Input.** Line 1 me `T` hai. Har pump 2 lines leta hai: ek me `n`, aur ek me uski `n` readings. Starter khaali hai, isliye sab kuch aap padhte ho.

- Kya 1000 khud kharab hai? **Nahi.** "1000 se upar" matlab `x > 1000`. Doosre pump me 1000 safe hai aur 1001 pehli kharab reading hai, position 3 par.
- Kya kisi pump me koi kharab reading na ho, aisa ho sakta hai? **Haan.** Tab `0` chhapo. Positions 1 se shuru hoti hain, isliye 0 kabhi asli position nahi ho sakti.
- Kya ek se zyada kharab readings ho sakti hain? **Haan.** Sirf pehli ginti hai. Baad ki kharab readings jawab nahi badalni chahiye.
- Kya pehli kharab reading ke baad wali readings bhi padhni hain? **Haan.** Wo abhi bhi input me hain. Agar hum unhe chhod dein, to agla pump unhe apna `n` aur readings samajh kar padhta hai.

**Output.** `T` lines; line `i` pump `i` ka jawab hai.

> **Note:** Input numbers ki ek lambi dhaara hai. `cin`, `scanf` aur `In` nahi jaante ki ek case kahan khatam hota hai. Sirf aapka loop jaanta hai: use har pump ke liye bilkul `n` readings leni hain, ek bhi kam nahi.

## Hal tak pahuncho

Pichhle `break` chapter me aap pehle match par ruk sakte the, kyunki program uske turant baad khatam ho jaata tha. Yahan khatam nahi hota: aage ek aur pump hai. Isliye loop ko saari `n` readings tak chalne do, aur ek variable ko jawab yaad rakhne do:

- Ek pump ki readings se pehle `pos = 0` rakho. Iska matlab "abhi tak koi kharab reading nahi dikhi".
- Reading `i` ke liye (1 se `n` tak): `x` padho; agar `pos == 0` aur `x > 1000`, to `pos = i` rakho.
- Loop ke baad `pos` chhapo.

Test `pos == 0` pakka karta hai ki sirf **pehli** kharab reading save ho. Ye ek hi box me flag bhi hai aur jawab bhi.

**Udaharan 1:** pehla sample → `2`, `3`, `0`

Kyun ye example? Ye main galti pakadta hai. `break` wala code pump 1 ko `200 1500` ke baad rok deta hai. Numbers `300 900` bach jaate hain. Phir pump 2 `n = 300` padhta hai aur `900 3 999 1000 1001 ...` ko apni readings maanta hai, to `3` ki jagah `5` chhaapta hai. Pump 1 khud sahi tha, isliye bug dikhna mushkil hai.

**Udaharan 2:** `T = 2`; pump 1 me `3` readings `1001 2000 3000`, pump 2 me `1` reading `5` → `1`, `0`

Kyun ye example? Ye doosra sample hai. Pump 1 ki saari readings kharab hain, par jawab pehli hai, position 1. Aur pump 2 dikhata hai ki har pump ke liye jawab wapas 0 hona chahiye: agar `pos` reset nahi hota, to pump 2 bhi `1` chhaapta hai.

**Udaharan 3:** ek pump `4` readings `10 20 30 1001` ke saath → `4`

Kyun ye example? Kharab reading aakhri hai. Jo code positions 0 se ginta hai wo `3` chhaapta hai. Aakhri reading ki position `n` hai, `n − 1` nahi.

| Pump | Readings | Sahi | `break` | 0-based |
|---|---|---|---|---|
| 1 | 200 1500 300 900 | 2 | 2 | 1 |
| 2 | 999 1000 1001 | 3 | 5 | 2 |
| 3 | 5 6 | 0 | 0 | 0 |

**Observations.**

- `break` bug aakhri case par kabhi nahi dikhta, na us case par jiski kharab reading uska aakhri number ho. Tests me aisa pump chahiye jisme pehli kharab reading ke baad readings bachi hon, aur uske baad ek aur pump ho.
- Jawab pehli kharab reading par fix ho jaata hai; baad ka saara kaam sirf padhna hai.
- Har reading ek baar padhi jaati hai, to kaam `n` ka sum hai, plus `T`.

### Brute force

Input number by number ki jagah line by line padho. Tab ek pump ki readings ek poori line hain, aur us line ke andar jaldi rukne se agle pump ko nuksaan nahi hota. 1000 se upar wali pehli reading tak list ko `while` loop se scan karo.

```text
READ T
REPEAT T TIMES:
    READ the line with n
    READ the next line into a list
    i ← 0
    WHILE i < length AND list[i] <= 1000:
        i ← i + 1
    IF i = length THEN PRINT 0 ELSE PRINT i + 1
```

Ye sahi hai, par sirf isliye ki har pump bilkul ek line me hai. Agar input readings ko kai lines me rakhta, to ye toot jaata. Ye poora pump memory me bhi rakhta hai.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ n
    pos ← 0
    FOR i ← 1 TO n:
        READ x                      (always, for every i)
        IF pos = 0 AND x > 1000 THEN pos ← i
    PRINT pos
```

**Ek galat mod: `if (x > 1000) { pos = i; break; }`.** Ye `break` chapter ka natural code hai. Par ye pump ka baaki hissa input me chhod deta hai. Pehla sample `2 5 0` chhaapta hai. Bade inputs par agla "n" koi bhi reading ho sakti hai, jaise 900, aur uske baad sab kachra hai.

**Ek aur galat mod: 0 se ginna.** `pos = i` ke saath `for (int i = 0; i < n; i++)` 0-based position deta hai: 2nd reading ke liye `1`. Statement 1 se ginta hai. Aur tab 0 ka matlab "pehli reading" aur "koi nahi" dono hota, jo ho nahi sakta.

> **Note:** Agar aap sach me jaldi rukna chahte ho, to bhi case ka baaki hissa khatam karna hoga: `break` ke baad bachi readings padh kar phenk do. `pos == 0` test ke saath loop rakhna zyada simple hai aur wahi kaam karta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `pos` case loop ke andar `= 0` ke saath declare hai?
- Kya andar wala loop saari `n` readings padhta hai, bina `break` ke?
- Kya test `pos == 0 && x > 1000` hai, taaki sirf pehli kharab reading rahe?
- Kya positions 1 se shuru hoti hain (`for (int i = 1; i <= n; i++)`)?
- Kya aapne aisa pump test kiya jisme pehli kharab reading ke baad readings hon, aur uske baad ek aur pump?
- Kya samples `2 3 0` aur `1 0` chhaapte hain, har line me ek?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:first-fault-dry-run]]

| tc | n | Padhi gayi readings | Pehli kharab | Chhapa pos |
|---|---|---|---|---|
| 1 | 4 | 200 1500 300 900 | 2 | 2 |
| 2 | 3 | 999 1000 1001 | 3 | 3 |
| 3 | 2 | 5 6 | koi nahi | 0 |

Pump 1 me jawab pata hone ke baad bhi loop 300 aur 900 padhta rehta hai. Isi wajah se pump 2 apne `3` se shuru hota hai.

**Time complexity (samay) kya hai?** O(T + sum of n): har reading ek baar padhi jaati hai. Worst case me `break` waise bhi ise fast nahi karta, kyunki kharab reading aakhri ho sakti hai.

**Space complexity kya hai?** O(1): current pump ke liye `n`, `pos`, `i` aur `x`.

**Interesting observations.**

- `break` wala bug koi error message nahi deta. Program chupchaap galat numbers padhta hai aur galat jawab chhaapta hai. Kabhi kabhi wo input ke end ke paar bhi chala jaata hai.
- Brute force ki line by line reading ke saath `break` safe hota. Ye ek wajah hai ki kuch coders poori lines padhte hain. Par number by number reading normal tareeka hai, isliye har case poora karna seekho.

**Common mistakes.**

- Reading loop ke andar `break`.
- 0-based position.
- `pos` ko case loop ke upar declare karna, jisse pehle fault ke baad koi pump phir `0` nahi chhaap sakta.
- 1000 ko kharab maanna (`>` ki jagah `>=`).

> **Note:** Is chapter ka sabse achha hand test: 2 cases, jisme pehle case ka jawab jaldi aaye aur uske baad aur numbers hon. Agar case 2 sahi aata hai, to aapka program poore cases padhta hai.

**Related problems.** `first-negative-position` ek list me pehli position dhoondhti hai, jahan `break` theek hai kyunki sirf ek list di gayi hai. `t-cases-count-passes` har case me list padhti hai aur use bhi poori padhni hai. `t-cases-max-digit-sum` is chapter ki agli problem hai.

**Interview follow-up.** Agar aapko har pump ki kharab readings ki ginti bhi chhapni ho to? Tab aapko waise bhi har reading chahiye, isliye `break` mumkin hi nahi, aur "flag ke saath padhte raho" wala loop hi ek shape hai jo chalta hai. `pos` ke paas declare kiya ek counter `bad` jodo, aur har `x > 1000` par usme 1 jodo.

**Case ka har number padho, jawab pata hone ke baad bhi; pehli position `pos` me rakho, har case ke liye use 0 par reset karo, aur 1 se gino.**
