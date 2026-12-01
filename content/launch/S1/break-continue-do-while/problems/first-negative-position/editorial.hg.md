## Samasya

**Yangchen ke paas apne momo stall ke `n` dinon ke results hain (1 ≤ n ≤ 10^5). Loss ek negative number hai. Pehle loss ka din number chhapo, din 1 se gin kar, ya `-1` agar koi loss nahi hai.**

```text
Input:  6
        120 85 0 -40 75 -10
Output: 4
```

Ye ek search hai: dinon par chalte jao aur pehle matching din par ruk jao. Ye `break` ka sabse seedha kaam hai, aur isme saaf dikhta hai ki `break` kya bachata hai aur kya badalta hai.

## Samasya samjho

**Input.** Line 1 me `n` hai. Line 2 me `n` poore numbers hain: din 1 se din `n` tak ke results. Starter ne `n` padh liya hai. Values aap apne loop ke andar ek ek karke padhte ho.

- Kya koi value 0 ho sakti hai? **Haan.** 0 ka matlab na profit, na loss. Ye negative **nahi** hai, isliye ye loss nahi hai.
- Kya har value negative ho sakti hai? **Haan.** Tab din 1 jawab hai.
- Kya aisa ho sakta hai ki koi value negative na ho? **Haan.** Tab `-1` chhapo.
- Kya kai losses ho sakte hain? **Haan.** Sirf pehla gina jaata hai.

**Output.** Ek number. Din 1 se gine jaate hain, isliye jawab 1 se `n` ke beech hai, ya `-1` hai.

> **Note:** Yahan "position" ka matlab hai din number jo 1 se shuru hota hai. Agar aapka loop counter 0 se shuru hota hai, to chhapne se pehle 1 jodna padega. Dono ko mila dena is problem ka sabse aam bug hai.

## Hal tak pahuncho

Ek answer box `pos` rakho aur loop se pehle use `-1` set karo. Agar loss kabhi na mile, to yahi jawab dena hai. Phir dinon par chalo. Pehli negative value par din number `pos` me daalo aur `break` se loop chhodo. Loop ke baad `pos` chhapo. Ye lesson wala flag pattern hai: `pos` ek flag ki tarah kaam karta hai jo ye bhi yaad rakhta hai ki loss *kahan* mila.

**Udaharan 1:** `120 85 0 -40 75 -10` → `4`

Kyun ye example? Ye pehla sample hai. Din 3 par 0 hai, jo loss nahi hai, to loop aage chalta hai. Din 4 par −40 hai, pehla loss: `pos = 4` aur `break`. Din 6 bhi loss hai, par loop wahan kabhi nahi pahunchta. `break` ke bina code 6 chhaapta.

**Udaharan 2:** `30 0 15 60` → `-1`

Kyun ye example? Ye doosra sample hai. Koi value 0 se neeche nahi hai, to `break` kabhi nahi chalta. Loop din 4 ke baad normal tareeke se khatam hota hai, aur `pos` me ab bhi shuru wali value `-1` hai. "Nahi mila" wala jawab loop se pehle set ki gayi value se muft me mil jaata hai.

**Udaharan 3:** `-5` aur `n = 1` → `1`

Kyun ye example? Ye sabse chhota input hai. Sabse pehli value hi loss hai. Jawab 1 hai, 0 nahi, kyunki din 1 se shuru hote hain. Loop 1 round chalta hai aur ruk jaata hai.

**Udaharan 4:** `0 -1 0 -1` → `2`

Kyun ye example? Zeros aur losses mile jule hain. `x <= 0` jaisa test galti se din 1 par ruk jaata. Sahi test `x < 0` hai.

| Values | Pehla loss | `break` chala? | Rounds | Output |
|---|---|---|---|---|
| 120 85 0 -40 75 -10 | din 4 | haan | 4 | 4 |
| 30 0 15 60 | koi nahi | nahi | 4 | -1 |
| -5 | din 1 | haan | 1 | 1 |
| 0 -1 0 -1 | din 2 | haan | 2 | 2 |

**Observations.**

- Ek baar pehla loss pata chal gaya, to koi baad wala din jawab nahi badal sakta. Theek tabhi `break` safe hai.
- Agar loop bina `break` ke khatam hua, to kuch nahi mila. Shuru wali value `-1` us case ko sambhal leti hai.
- Jab loss hai, to rounds ki ginti khud jawab hai. Jab nahi hai, to wo `n` hai.

### Brute force

Har din padho, bina `break` ke. Ek flag `found` rakho. Negative value par din tabhi save karo jab `found` abhi false ho, aur phir `found` ko true kar do.

```text
READ n
pos ← -1
found ← false
FOR day FROM 1 TO n:
    READ x
    IF x < 0 AND NOT found THEN
        pos ← day
        found ← true
PRINT pos
```

Ye sahi hai: sirf pehla loss test paas kar sakta hai, kyunki uske baad `found` true hai. Par ye hamesha saare `n` din padhta hai, tab bhi jab jawab din 1 ho.

### Optimal

```text
READ n
pos ← -1
FOR day FROM 1 TO n:
    READ x
    IF x < 0 THEN
        pos ← day
        BREAK
PRINT pos
```

Yahan `break` flag `found` ki jagah le leta hai. Pehle loss ke baad hum loop se bahar hain, to baad wale loss ko `pos` badalne ka mauka hi nahi milta.

**Ek galat mod: `break` nahi.** Agar aap `pos = day` likho aur `break` bhool jao, to har loss `pos` ko overwrite karta hai. Tab code **aakhri** loss chhaapta hai. Pehle sample par ye 4 ki jagah 6 chhaapta hai.

**Ek aur galat mod: loop ke andar chhaapna.** Kuch log loss milte hi `day` chhaap dete hain, aur phir loop ke baad "nahi mila wale case ke liye" `-1` chhaapte hain. Par loop ke baad wali line hamesha chalti hai. Jab loss hai, to output me 2 lines aati hain: `4` aur `-1`. Faisla loop ke baad karo, `pos` se.

> **Note:** `break` ki wajah se line 2 ka baaki hissa kabhi padha nahi jaata. Yahan ye theek hai: program `pos` chhaapta hai aur loop ke turant baad khatam ho jaata hai. Kai test cases wale contest input me bina padhe numbers wahin pade rahenge, aur agla test case galti se unhe padh lega. Isliye jaldi padhna tabhi roko jab program uske turant baad khatam ho jaaye.

## Code likho

Submit karne se pehle ye check karo:

- Kya `pos` loop se pehle `-1` se shuru hota hai?
- Kya test `x < 0` hai, `x <= 0` nahi?
- Kya din number 1 se shuru hota hai? Agar counter 0 se shuru hai, to kya counter me 1 jod kar chhaapte ho?
- Kya `pos = day` ke turant baad `break` hai?
- Kya `pos` ek hi baar, loop ke baad chhaapte ho, aur loop ke andar kuch nahi?
- Kya pehla sample 4 chhaapta hai, aur doosra -1?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:first-loss-dry-run]]

| day | x | x < 0? | pos |
|---|---|---|---|
| 1 | 120 | nahi | -1 |
| 2 | 85 | nahi | -1 |
| 3 | 0 | nahi | -1 |
| 4 | -40 | haan, `break` | 4 |

Din 5 aur 6 kabhi padhe nahi jaate. Hum 4 chhaapte hain.

**Time complexity (samay) kya hai?** Sabse bure case me O(n), jab koi loss nahi hai ya akela loss aakhri din par hai. Jab pehla loss jaldi aata hai, loop jaldi ruk jaata hai: din 1 par loss sirf 1 round leta hai. Brute force hamesha `n` rounds karta hai.

**Space complexity kya hai?** O(1): bas `n`, `day`, `x` aur `pos`. Hum list kabhi store nahi karte.

**Dilchasp observations.**

- `-1` "nahi mila" ki tarah kaam karta hai kyunki asli din number kabhi negative nahi hota. "Nahi mila" ke liye aisi value chuno jo kabhi asli jawab na ho sake.
- Yahi loop kisi bhi tarah ki pehli value dhoondh leta hai: pehli even value, 100 se upar pehli value, target ke barabar pehli value. Sirf test badalta hai.

**Aam galtiyan.**

- `break` bhoolna, to aakhri loss chhapta hai.
- 0-based position chhaapna, to din 4 ki jagah 3 aata hai.
- `x <= 0` test karna, to 0 wala din loss gina jaata hai.
- Har baar loop ke baad `-1` chhaapna.
- `pos = -1` loop ke andar set karna, to har round me reset ho jaata hai.

> **Note:** Jab bhi "pehla" wala search likho, 2 losses wala input zaroor test karo. Agar code doosra chhaapta hai, to `break` gayab hai ya galat jagah par hai.

**Related problems.** `prime-check-flag` wahi idea use karta hai: loop se pehle set ki gayi value, pehle divisor par badlav aur `break`, aur loop ke baad faisla. `skip-multiples-of-three` is chapter ka doosra hissa hai: wahan `continue` loop khatam karne ki jagah ek round chhodta hai.

**Interview follow-up.** **Aakhri** loss kaise dhoondhoge? `break` hata do aur har loss ko `pos` overwrite karne do: is problem ka bug wahan jawab hai. Agar pehla aur aakhri dono loss chahiye, to ek doosra variable rakho jo sirf ek baar set ho.

**Loop se pehle `pos = -1` rakho; pehli negative value par 1-based din save karo aur `break` karo; loop ke baad `pos` chhapo.**
