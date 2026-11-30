## Samasya

**Tumhare paas abhi `s` rupaye hain aur tum har din ke end me `d` rupaye bachaate ho. Chhapo ki kitne din baad tumhara paisa kam se kam `t` hoga. Agar `s` pehle se kam se kam `t` hai, to 0 chhapo.**

```text
Input:  500 200 1500
Output: 5
```

Ye ek aisa loop hai jo goal par rukta hai, jaise finish line tak ki race. Har round roz ki bachat jodta hai aur ek din ginta hai. Do jaal chhote hain par asli hain: "kam se kam" ka matlab (kya bilkul `t` tak pahunchna kaafi hai?), aur din ki ginti ki shuruaati value.

## Samasya samjho

**Input.** Ek line me 3 poore numbers `s d t`: abhi ka paisa, roz ki bachat, aur target.

- Kya `s` pehle se kaafi ho sakta hai? **Haan.** Agar `s >= t`, to koi din nahi chahiye. `0` chhapo.
- Kya bilkul `t` tak pahunchna kaafi hai? **Haan.** Goal "kam se kam `t`" hai, isliye `money == t` safalta hai.
- Kya `d` 0 ho sakta hai? **Nahi.** `d` kam se kam 1 hai, isliye paisa har din badhta hai aur loop hamesha khatam hota hai.
- Numbers kitne bade ho sakte hain? `t` 10^15 ho sakta hai, isliye `money` 2^31 − 1 se aage ja sakta hai. C aur C++ me `long long` aur Java me `long` use karo.
- Zyada se zyada kitne din? Statement vaada karta hai ki `t − s ≤ 10^6 × d`, isliye jawab zyada se zyada 1000000 hai. 1000000 rounds ka loop tez hai.

**Output.** Ek poora number: dino ki ginti.

**Process.** `money = s` aur `days = 0` se shuru karo. Jab tak paisa `t` se kam hai, `d` jodo aur ek din gino.

> **Note:** Loop condition goal ki ulti hai. Goal `money >= t` hai. Isliye loop tab tak chalta hai jab tak `money < t` hai.

## Hal tak pahuncho

Chalo Rupali ke savings app ko din ba din follow karte hain. Har din ke end ka balance likho aur pehle us balance par ruko jo target tak pahunche.

**Udaharan 1:** `500 200 1500` → `5`

Kyun ye example? Ye pehla sample hai. Balance 700, 900, 1100, 1300, 1500 chalta hai. Din 5 par wo bilkul 1500 hai. Ye "kam se kam 1500" hai, isliye hum 5 par rukte hain, 6 par nahi.

**Udaharan 2:** `2000 300 1800` → `0`

Kyun ye example? Ye doosra sample hai. 2000 pehle se kam se kam 1800 hai, isliye koi din guzarne se pehle hi goal poora hai. Loop body ko zero baar chalna chahiye.

**Udaharan 3:** `0 7 22` → `4`

Kyun ye example? Balance 7, 14, 21, 28 chalta hai. 3 din baad 21 abhi bhi 1 kam hai, isliye 4th din chahiye. Target ek din ke beech me padta hai, din par nahi.

**Udaharan 4:** `300 300 300` → `0`

Kyun ye example? `s` bilkul `t` ke barabar hai. Sahi condition ke saath `money < t` turant false hai, isliye jawab 0 hai. `money <= t` ke saath program 1 din aur bachaata hai aur `1` chhapta hai.

**Observations.**

- Jawab wo ginti hai jitni baar loop body chalti hai. Isliye `days` 0 se shuru hota hai, loop se pehle ho chuke rounds ki ginti.
- `money` loop ke andar badalta hai aur goal ki taraf badhta hai, kyunki `d ≥ 1`. Isiliye loop hamesha nahi chal sakta.
- Din `k` par balance `s + k × d` hai. Loop bas ye ek jod ek ek karke banata hai.

### Brute force

Har din number `k` = 0, 1, 2, … aazmao aur us din ka paisa shuru se, ek multiplication ke saath, nikaalo. Pehla `k` jo target tak pahunche wahi jawab hai:

```text
k ← 0
WHILE NOT (s + k × d ≥ t):
    k ← k + 1
PRINT k
```

Ye sahi hai, aur accha checker hai, kyunki ye koi chalta hua total nahi rakhta jo galat shuru ho sake. Par ye har round phir se multiply karta hai, aur condition me "NOT" galat likhna aasaan hai.

### Optimal

```text
READ s, d, t
money ← s
days ← 0
WHILE money < t:
    money ← money + d
    days ← days + 1
PRINT days
```

Ye counter aur accumulator ek saath hain. `money` accumulator hai, `s` se shuru hota hai aur `d` jodta hai. `days` counter hai, 0 se shuru hota hai aur 1 jodta hai. Dono ek hi round me badalte hain.

**Ek galat mod: `money <= t`.** Goal ko "target ke paar jao" padhna aasaan hai. `<=` ke saath loop `money == t` par bhi chalta rehta hai. Pehle sample me balance 1500 tak pahunchta hai, loop ek baar aur 1700 tak chalta hai, aur program `6` chhapta hai. `300 300 300` ke liye ye `1` chhapta hai, jabki koi bachat nahi chahiye.

**Ek aur galat mod: din 1 se shuru karna.** Agar tum sochte ho "pehla din din 1 hai" aur `days = 1` likhte ho, to har jawab 1 zyada aata hai. Sample `6` chhapta hai, aur `2000 300 1800` `1` chhapta hai. Counter ko ab tak ho chuke rounds ki ginti se shuru hona chahiye, jo 0 hai.

> **Note:** Har counting loop ka ek jaldi test: use aisa input do jisme goal pehle se poora ho. Jawab 0 hona chahiye. Dono galat mod is test me fail hote hain.

## Code likho

Submit se pehle ye check karo:

- Kya `money` `s` se, aur `days` 0 se shuru hota hai?
- Kya condition `money < t` hai, `money <= t` nahi?
- Kya body `money` me `d` aur `days` me 1 jodti hai?
- Kya `money` aur `t` `long long` (C, C++) ya `long` (Java) hain?
- `s >= t` ke liye kya tum `0` chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `500 200 1500`, par dry-run karte hain.

[[visual:savings-dry-run]]

| Round | pehle money | baad me money | days | kya hota hai |
|---|---|---|---|---|
| 1 | 500 | 700 | 1 | 500 < 1500, bachao |
| 2 | 700 | 900 | 2 | 700 < 1500, bachao |
| 3 | 900 | 1100 | 3 | 900 < 1500, bachao |
| 4 | 1100 | 1300 | 4 | 1100 < 1500, bachao |
| 5 | 1300 | 1500 | 5 | 1300 < 1500, bachao |
| ruko | 1500 | 1500 | 5 | 1500 < 1500 false hai; `5` chhapo |

Aakhri check 1500 ko 1500 se compare karta hai. `<` ke saath wo kehta hai "ruko", jo sahi hai.

**Time complexity (samay) kya hai?** O(answer): har din ek round, yahan zyada se zyada 1000000 rounds. Space O(1) hai. Brute force bhi O(answer) hai, har round ek extra multiplication ke saath.

**Dilchasp observations.**

- Casting chapter se tum ek tez tareeka jaante ho: jab `t > s` ho, jawab `(t − s) / d` ka ceiling hai. Loop aur formula ko har test par sahmat hona chahiye, jo ek badhiya self-check hai.
- Vaada `t − s ≤ 10^6 × d` sirf loop ko chhota rakhne ke liye hai. Iske bina `t` = 10^15 aur `d` = 1 ko 10^15 rounds chahiye hote, bahut dheema.
- Agar `money` `int` hota, to wo kabhi 2147483647 se aage nahi ja sakta. Usse upar ke target ke liye `money < t` hamesha true rehta, aur program kabhi nahi rukta.

**Aam galtiyan.**

- `<=` likhna, jisse bilkul barabar pahunchna goal tak pahunchna nahi gina jaata.
- `days` ko 1 se shuru karna, jisse har jawab 1 zyada aata hai.
- `money` ko `int` me rakhna, jisse bade targets par loop hamesha chalta hai.
- Loop se pehle "din 1 ke liye" `d` jodna, jo `s >= t` wala check chhod deta hai.

> **Note:** Agar bade target wala test atka hua lage, pehle overflow par shak karo. Wrap hua `int` chhote loop ko kabhi na khatam hone wala bana sakta hai.

**Related problems.** `halve-to-one` bhi goal tak rounds ginta hai, par wo sum badhane ki jagah ek number chhota karta hai. `digits-last-to-first` aisa loop use karta hai jiske rounds digits ki ginti tay karti hai.

**Interview follow-up.** Agar Rupali har 7th din `c` rupaye kharch bhi kare to? Tab formula ulajh jaata hai, par loop ko andar sirf ek line aur chahiye: jo din 7 ke multiples hain, un par `c` ghatao. Yahi jagah hai jahan simulation loop maths se aasaan hai. Dhyaan rakho: agar `c ≥ 7 × d`, to paisa shayad kabhi na badhe, aur loop kabhi khatam na ho.

**Jab tak goal poora nahi (`money < t`) loop chalao, din ka counter 0 se shuru karo, aur paisa 64 bits me rakho.**
