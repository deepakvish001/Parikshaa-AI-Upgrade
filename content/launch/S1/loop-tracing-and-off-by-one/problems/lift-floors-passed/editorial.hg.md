## Samasya

**2 floors `a` aur `b` padho, har ek −5 se 200 tak. `a` se `b` tak har floor chhapo, dono shamil, usi kram me jisme `a` se `b` jaati lift unpar pahunchti hai, ek line par.**

```text
Input:  3 -2
Output: 3 2 1 0 -1 -2
```

Ye lesson ka fence-post sawaal hai, ek twist ke saath. Lift upar ya neeche ja sakti hai, isliye ek loop kaafi nahi. Har disha ko apni shuruaat, apni condition aur apna step chahiye, aur dono ko bilkul floor `b` par rukna hai, usse ek floor pehle nahi.

## Samasya samjho

**Input.** 2 poore numbers `a` aur `b`. Starter ne unhe pehle se padh liya hai.

- Kya lift neeche ja sakti hai? **Haan,** jab `a > b` ho. Tab floors bade se chhote ki taraf chhapte hain.
- Kya `a` `b` ke barabar ho sakta hai? **Haan.** Lift hilti nahi, aur output sirf number `a` hai.
- Kya floors negative ho sakte hain? **Haan.** Floors −1 se −5 basement hain, aur floor 0 ground floor hai. Negative numbers minus sign ke saath chhapte hain.
- Kya `a` aur `b` dono chhapte hain? **Haan.** Nilesh shuru wala floor aur aakhri floor bhi likhte hain.

**Output.** Ek line jisme `|a − b| + 1` numbers hain, beech me ek-ek space.

**Process.** Disha chuno. `a` se shuru karo. Ek baar me 1 floor `b` ki taraf badho. Har floor chhapo, aur `b` chhapte hi ruk jao.

> **Note:** 4 se 9 tak 9 − 4 + 1 = 6 floors hain, 5 nahi. 3 se neeche −2 tak 3 − (−2) + 1 = 6 floors hain. `+ 1` shuru wale floor ko ginta hai. Ye lesson ka fence-post niyam hai.

## Hal tak pahuncho

Chalo test lift ke kuch safar dekhte hain.

**Udaharan 1:** `3 -2` → `3 2 1 0 -1 -2`

Kyun ye example? Ye pehla sample hai. Lift neeche jaati hai aur ground floor se basements me pahunchti hai. Ye neeche wala loop aur minus signs check karta hai.

**Udaharan 2:** `4 9` → `4 5 6 7 8 9`

Kyun ye example? Ye doosra sample hai, upar jaata hua. `f < b` wala loop sirf 4 se 8 chhapta hai. Paanch numbers jaldi me sahi lagte hain, par floor 9 gayab hai.

**Udaharan 3:** `7 7` → `7`

Kyun ye example? Ye sabse chhota safar hai. Loop bilkul 1 round chalta hai. `f < b` wala loop yahan 0 round chalta hai aur khaali line chhapta hai.

**Udaharan 4:** `-5 200` → 206 numbers

Kyun ye example? Ye sabse lamba safar hai. Ye check karta hai ki sample ke liye code me kuch type nahi kiya gaya, aur tower ke dono sire chhapte hain.

**Observations.**

- Upar jaate hue floor `+1` se badalta hai, aur jab tak `f <= b` hai lift ko chalte rehna hai.
- Neeche jaate hue floor `-1` se badalta hai, aur jab tak `f >= b` hai lift ko chalte rehna hai.
- `a == b` wala case upar wale loop me fit hota hai: wo ek baar chalta hai, `f = a` ke liye, aur ruk jaata hai.
- Space numbers ke beech aata hai, isliye spaces floors se ek kam hote hain.

### Brute force

Ek zyada seedha tareeka loop ki condition me disha ke baare me nahi sochta. Wo tower ke har floor se guzarta hai aur `a` aur `b` ke beech wale rakh leta hai:

```text
READ a, b
IF a <= b:
    FOR f FROM -5 UP TO 200:
        IF a <= f AND f <= b: PRINT f
ELSE:
    FOR f FROM 200 DOWN TO -5:
        IF b <= f AND f <= a: PRINT f
```

Ye hamesha 206 floors dekhta hai, 1 floor ke safar ke liye bhi. Ye sahi hai kyunki range test `a <= f AND f <= b` dono sire shamil karta hai. Par ye sirf isliye chalta hai kyunki tower chhota hai. Aur do dishaon ke liye ise bhi do loops chahiye.

### Optimal

Sirf safar ke floors par loop chalao:

```text
READ a, b
IF a <= b:
    FOR f FROM a, WHILE f <= b, STEP +1:
        PRINT f (with a space before it if f != a)
ELSE:
    FOR f FROM a, WHILE f >= b, STEP -1:
        PRINT f (with a space before it if f != a)
```

Har loop bilkul `|a − b| + 1` round chalta hai. Har hissa kahani se milta hai: `a` se shuru karo, jab tak floor `b` paar na ho chalte raho, aur safar ki disha me 1 floor badho.

**Ek galat mod: ek floor pehle rukna.** Bahut se beginners "`b` tak jao" ko "`f < b` tak jao" padhte hain. Par condition batati hai ki kab **chalte rehna** hai. `f < b` ke saath `b` wala round kabhi nahi chalta. `4 9` ke liye output `4 5 6 7 8` hai. `7 7` ke liye output khaali hai.

**Ek aur galat mod: sirf ek loop.** Sirf `for (f = a; f <= b; f++)` wala program upar jaate har safar ko pass karta hai. `3 -2` ke liye check `3 <= -2` shuru me hi false hai, isliye loop 0 round chalta hai aur line khaali rehti hai.

> **Note:** Kisi bhi loop ke liye lesson ke do sawaal poochho: pehli value kya hai, aur aakhri value kya hai? Yahan pehli hamesha `a` hai aur aakhri hamesha `b`, dono dishaon me.

## Code likho

Submit se pehle ye check karo:

- Kya ek `if` disha chunta hai, jisme `a <= b` upar jaata hai?
- Kya upar ki condition `f <= b` aur neeche ki condition `f >= b` hai?
- Kya neeche ka step `f--` hai, `f++` nahi? Neeche jaate hue `f++` se `f` `b` se door jaata hai aur loop nahi rukta.
- Kya numbers ke beech space hai, par pehle number se pehle nahi?
- Kya poora jawab ek line par hai?

[[code-tabs]]

C++ aur Python tabs line ko ek string me banate hain aur ek baar chhapte hain. C tab har number chalte-chalte chhapta hai. Dono ka output ek hi hai.

## Jaancho aur seekho

Chalo code ko pehle sample, `3 -2`, par dry-run karte hain.

[[visual:lift-dry-run]]

| Round | f | f >= -2? | round ke baad line |
|---|---|---|---|
| 1 | 3 | haan | 3 |
| 2 | 2 | haan | 3 2 |
| 3 | 1 | haan | 3 2 1 |
| 4 | 0 | haan | 3 2 1 0 |
| 5 | -1 | haan | 3 2 1 0 -1 |
| 6 | -2 | haan | 3 2 1 0 -1 -2 |
| 7 | -3 | nahi: ruko | – |

Loop tab rukta hai jab `f` −3 hai, `b` se ek floor neeche. Chhe floors chhapte hain, jo 3 − (−2) + 1 hai.

**Time complexity (samay) kya hai?** O(|a − b|): safar ke har floor ka ek round, zyada se zyada 206 round.

**Space complexity kya hai?** Variables ke liye O(1), aur saath me khud line.

**Dilchasp observations.**

- Loop ke baad `f` hamesha `b` se 1 kadam aage hota hai: upar jaate hue `b + 1`, neeche jaate hue `b − 1`. Loop us pehli value par rukta hai jo condition todti hai.
- Ek hi jodi ke liye dono dishaon me chhape floors ki ginti same hai: `3 -2` aur `-2 3` dono 6 floors chhapte hain.
- 1 ya 2 floors wale safar sabse acche tests hain. Wo off-by-one turant dikha dete hain.

**Aam galtiyan.**

- `<` ya `>` use karna, jisse floor `b` kho jaata hai.
- Sirf upar jaane wala loop likhna.
- Neeche jaane wale loop me `f++` use karna, jisse loop kabhi khatam nahi hota.
- Jab output ek line maange, tab har floor alag line par rakhna.
- Numbers ke beech space na dena, jaise `456789`.

> **Note:** Jab ek test pass ho, wahin mat ruko. Wahi safar ulti disha me try karo, aur `a == b` try karo. Ye do tests dono loops aur sabse chhota case cover karte hain.

**Related problems.** `trace-doubling-loop` ek aisa loop trace karne ko kehta hai jisme `x` bilkul seema par aata hai. `loop-last-value` 1 se bade step wale loop ke rounds ki ginti aur aakhri value maangta hai.

**Interview follow-up.** Ise ek hi loop se kaise likhoge? Pehle `step` ko 1 ya −1 set karo, `a` chhapo, aur phir jab tak `f != b` hai, `f = f + step` karo aur `f` chhapo. Is version par bharosa karne se pehle `7 7` aur `3 -2` trace karo.

**Dono sire shamil safar ke liye pehle disha chuno, phir loop ki condition me aakhri floor shamil karo: upar jaate hue `f <= b` aur neeche jaate hue `f >= b`.**
