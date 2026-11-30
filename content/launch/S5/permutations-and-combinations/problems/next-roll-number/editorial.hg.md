## Samasya

**Har roll number ke numbers ko dictionary order ke agle kram me badlo aur uske saath `next` print karo. Agar wo pehle se aakhri kram hai, to uski jagah sabse chhote kram ke saath `wrapped` print karo.**

```text
Input        Output
2            next 3 1 2
3            wrapped 1 2 3
2 3 1
3
3 2 1
```

`1 2 3` ke kram pehle se aakhri tak `1 2 3`, `1 3 2`, `2 1 3`, `2 3 1`, `3 1 2`, `3 2 1` hain. `2 3 1` ke baad wala `3 1 2` hai. Roll number `3 2 1` bilkul aakhri kram hai, to koi agla nahi, aur hum `1 2 3` se phir shuru karte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me shuru karne se pehle do sawaal poochho: "Kya numbers repeat ho sakte hain?" aur "Aakhri kram ke baad kya hona chahiye?" Yahan jawab hain "haan" aur "sabse chhote par wrap". Dono code badalte hain: repeats tay karte hain ki tum `<` se compare karoge ya `<=` se, aur wrap ek aisa case hai jo bahut se solutions bhool jaate hain.

Chalo statement ko uske **key hisson** me todte hain:

- Roll number **`n` numbers** ki list hai. Naya roll number **unhi numbers** ko use karta hai, bas alag kram me.
- Kram **dictionary order** me compare hote hain: pehli jagah jahan do kram alag hain wahi faisla karti hai.
- Hume **agla** kram chahiye: wo sabse chhota kram jo diye gaye se **sach me bada** ho.
- **Numbers repeat ho sakte hain.** Jo kram ek jaise dikhte hain wo ek kram hain, to `1 2 2` ke baad phir `1 2 2` nahi aana chahiye.
- Agar diya gaya kram **aakhri** hai, to `wrapped` aur **sabse chhota** kram print karo, yaani numbers badhte kram me.
- **`10^4` roll numbers** tak hain aur kul **`7 · 10^4` numbers** tak. Kram list karna sawaal se baahar hai: hume seedha agle par koodna hai.
- `nextOrder` array ko **usi jagah** badalta hai aur lautata hai ki agla kram tha ya nahi.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool nextOrder(vector<long long>& a) {
    // 1. find the pivot: from the right, the first a[i] < a[i + 1]
    // 2. if there is one: swap a[i] with the rightmost value bigger than it
    // 3. reverse everything after i (everything, if there is no pivot)
    // return whether there was a pivot
}
```

Abhi nahi pata ki har step kyun kaam karta hai. Par ye pata hai ki andar kya jaata hai (ek roll number) aur bahar kya aata hai (wahi array, badla hua, aur ek haan/na jawab).

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Ek number ka ek kram hai, to jawab `wrapped` aur wahi number.
- Kya saare numbers barabar ho sakte hain? **Haan.** Phir sirf ek kram: `wrapped`.
- Numbers kitne bade hain? **`10^9` tak.** Wo 32-bit `int` me aa jaate hain; hum unhe kabhi jodte nahi.
- Ek roll number kitna lamba hai? **`7 · 10^4` tak**, agar wo akela ho.
- Kya bahut se roll numbers hain? **Haan, `10^4` tak.** To tezi se padho aur output ek buffer me banao.

### Output ke baare me sawaal

- Kitni lines? **Har roll number ki ek.**
- Line par kya hai? **Ek shabd, phir `n` numbers**, sab ek-ek space se alag.
- Kaunsa shabd? **`next`** agar agla kram tha, **`wrapped`** agar hum sabse chhote par wapas gaye.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
1 2        ->  next 2 1
2 1        ->  wrapped 1 2
```

**Kyun ye example?** Ye chunaav wala sabse chhota case hai. Do numbers ke do kram hain. Upar jaate hue, agla kram unhe swap karta hai. Neeche jaate hue, ye aakhri kram hai, to wrap hota hai.

```text
2 3 1      ->  next 3 1 2

all orders of 1 2 3:
1 2 3
1 3 2
2 1 3
2 3 1   <- given
3 1 2   <- next
3 2 1
```

**Kyun ye example?** Ye pehla sample hai. Dekho kya badla: **pehli** jagah 2 se 3 hui, aur baaki jitna chhota ho sake utna bana, `1 2`. Sirf aakhri do jagah kyun nahi badli? Kyunki `3 1` pehle se `{1, 3}` ka sabse bada kram hai. 2 ke baad kuch bhi badh nahi sakta, to khud 2 ko badhna hoga.

```text
1 3 2 1    ->  next 2 1 1 3

the tail 3 2 1 only goes down: it is the biggest order of {1, 2, 3}
so the pivot is the first 1
the smallest value in the tail that is bigger than 1 is 2
swap: 2 3 1 1
make the tail 3 1 1 as small as possible: 1 1 3
```

**Kyun ye example?** Ye doosre sample me hai, aur isme ek repeat hai. Value 1 do baar aati hai, ek baar pivot ki tarah aur ek baar tail ke andar. Galat 1 ke saath swap kuch nahi badlega.

Hand run aur dry run ke liye hum pehla sample lenge: usme ek normal case aur ek wrap hai, aur wo itna chhota hai ki dimaag me rakh sako.

Kuch observations:

- Dictionary order me **aakhir sabse tez badalta hai**, counter ke aakhri digit ki tarah. To agla kram jitna ho sake utna right me badalta hai.
- Jo tail **sirf neeche jaati hai** (non-increasing) wo apne values ka sabse bada kram hai. Wo khud se badh nahi sakti.
- To **pivot** dhoondho: sabse right wali jagah `i` jahan `a[i] < a[i + 1]`. Uske baad sab kuch non-increasing hai. Pivot wo jagah hai jise badhna hai.
- Use **jitna kam ho sake** utna badhna chahiye: use **tail ke us sabse chhote value se swap karo jo usse bada hai**.
- Uske baad tail **jitni chhoti ho sake** utni honi chahiye: badhte kram me.
- Agar pivot nahi hai, to poora array sirf neeche jaata hai. Ye aakhri kram hai.

### Brute force

Sabse seedha idea: numbers ka har kram list karo, repeat hatao, sort karo, diya gaya kram dhoondho, aur uske baad wala lo. Agar diya gaya aakhri hai, to pehla lo.

Chalo `2 3 1` par haath se chalaate hain:

```text
sorted(set(permutations([2, 3, 1])))
  index 0: 1 2 3
  index 1: 1 3 2
  index 2: 2 1 3
  index 3: 2 3 1   <- found at index 3
  index 4: 3 1 2   <- answer: next 3 1 2
  index 5: 3 2 1
```

```python
orders = sorted(set(permutations(a)))
k = orders.index(a)
if k + 1 < len(orders):
    print("next", *orders[k + 1])
else:
    print("wrapped", *orders[0])
```

Ye hamara `brute.py` hai. Ye sahi hai, aur "agla" ka matlab dikhata hai. Par `n!` bahut buri tarah badhta hai: `n = 12` ke liye ye lagbhag 479 million kram hain, aur hamare roll numbers me 70000 numbers ho sakte hain. Brute force sirf `n ≤ 8` wale tests par chalta hai. Hume bina kuch list kiye agle kram par koodna hai.

### Optimal

Is chapter ki seating recursion ke baare me socho. Sorted numbers par chalne par wo har kram dictionary order me print karti hai: har leaf ek kram hai, aur agli leaf agla kram. Recursion ek leaf se agli tak kaise jaati hai? Wo stack me **wapas upar** jaati hai jab tak use aisa frame na mile jiske loop me abhi bhi ek **bada value ho jo try nahi hua**. Us frame ke neeche har frame par saare bade values try ho chuke the; yahi theek wo tail hai jo sirf neeche jaati hai. Jis frame par wo rukti hai wahi **pivot** hai. Wo wahan agla bada value leti hai, aur phir neeche jaati hai, pehle sabse chhote values try karte hue, jo tail ko badhta bana deta hai. Next permutation wahi chaal hai, seedha array par, bina tree aur bina stack ke.

To teen steps ye hain:

1. **Pivot dhoondho.** `i = n − 2` se shuru karo aur left chalo jab tak `a[i] >= a[i + 1]`. Pehle `i` par ruko jahan `a[i] < a[i + 1]`, ya `i = −1` par agar aisa koi nahi.
2. **Swap.** Agar `i >= 0`, `j = n − 1` se shuru karo aur left chalo jab tak `a[j] <= a[i]`. Ab `a[j]` `a[i]` se bada sabse right wala value hai. Dono ko swap karo.
3. **Tail reverse karo.** `a[i + 1]` se `a[n − 1]` tak reverse karo. Agar `i = −1`, to ye poora array reverse karta hai.

```python
def next_order(a):
    n = len(a)
    i = n - 2
    while i >= 0 and a[i] >= a[i + 1]:
        i -= 1
    if i >= 0:
        j = n - 1
        while a[j] <= a[i]:
            j -= 1
        a[i], a[j] = a[j], a[i]
    lo, hi = i + 1, n - 1
    while lo < hi:
        a[lo], a[hi] = a[hi], a[lo]
        lo += 1
        hi -= 1
    return i >= 0
```

Step 2 sahi value kyun chunta hai? `i` ke baad ki tail non-increasing hai, to uske values left se right chhote hote jaate hain. Right se chalte hue, `a[i]` se bada pehla value wo **sabse chhota** value hai jo `a[i]` se bada hai. Agar wo value kai baar aata hai, to hum uski **sabse right** copy lete hain, jo tail ko kram me rakhti hai.

Step 3 me reverse kaafi kyun hai, sort kyun nahi? Swap se pehle tail non-increasing thi. Humne uske ek value ki jagah `a[i]` rakha, jo hataye gaye value se chhota hai aur apne right ki kisi cheez se chhota nahi (isi liye `j` wahan ruka). To swap ke baad bhi tail **non-increasing** hai. Non-increasing list ko reverse karne se wo non-decreasing ban jaati hai: sorted, `O(n log n)` ki jagah `O(n)` me.

Wrap sahi kyun hai? Pivot na ho to array non-increasing hai, aakhri kram. Use reverse karne se non-decreasing array milta hai, sabse chhota kram. Step 3 ye `i = −1` par pehle hi kar deta hai, to wrap ko koi extra code nahi chahiye, sirf lautaya gaya `false`.

#### Beech me kuch kyun nahi aata

Chalo saabit karte hain ki hamara jawab sach me **agla** kram hai, sirf koi bada kram nahi. Koi bhi kram `b` lo jo `a` se bada hai. Pehli jagah dekho jahan `b` aur `a` alag hain, use `p` kaho.

- `p` pivot `i` ke baad nahi ho sakta. Agar `b` `a[0 .. i]` rakhta hai aur baad me alag hai, to uski tail unhi tail values ka bada kram hai. Par `a` ki tail pehle se apne values ka sabse bada kram hai. Namumkin.
- Agar `p < i`, to `b` ke paas jagah `p` par `a` se bada value hai. Hamara jawab `a[0 .. i − 1]` ko nahi badalta, to wo `b` se chhota hai.
- Agar `p = i`, to `b[i]` tail ka koi value hai jo `a[i]` se bada hai. Hamara jawab wahan aisa sabse chhota value rakhta hai, to `b[i]` kam se kam hamare jitna hai. Agar barabar hai, to `b` ki tail me wahi values hain jo hamare jawab me, aur hamari tail unka sabse chhota kram hai.

Har case me hamara jawab zyada se zyada `b` hai. To `a` aur hamare jawab ke beech koi kram nahi aata.

#### Pehle sample par hand run

```text
a = 2 3 1
i = 1: a[1] = 3 >= a[2] = 1, move left
i = 0: a[0] = 2 <  a[1] = 3, pivot at 0
j = 2: a[2] = 1 <= 2, move left
j = 1: a[1] = 3 >  2, stop
swap a[0], a[1]:  3 2 1
reverse a[1 .. 2]: 3 1 2      found = true   -> next 3 1 2

a = 3 2 1
i = 1: 2 >= 1, move left
i = 0: 3 >= 2, move left
i = -1: no pivot
reverse a[0 .. 2]: 1 2 3      found = false  -> wrapped 1 2 3
```

#### Wo repeat jo comparisons tay karta hai

Ab `1 2 2` lo. Kram hain `1 2 2`, `2 1 2`, `2 2 1`, to jawab `next 2 1 2` hai.

```text
a = 1 2 2
i = 1: a[1] = 2 >= a[2] = 2, move left      (with > we would stop here: wrong)
i = 0: 1 < 2, pivot at 0
j = 2: a[2] = 2 > 1, stop
swap a[0], a[2]: 2 2 1
reverse a[1 .. 2]: 2 1 2      -> next 2 1 2
```

Barabar padosi aisi jagah **nahi** hain jahan kram badh sake, to chalne ko unke aage nikalna hoga: `>=`. Aur step 2 me, pivot ke barabar value bada nahi hai, to `j` ko bhi uske aage nikalna hoga: `<=`.

#### C++ ke paas hai, Java ke paas nahi

C++ me `<algorithm>` me theek yahi function hai:

```cpp
bool found = next_permutation(a.begin(), a.end());
```

Wrap par ye `false` lautata hai, aur us case me array ko pehle hi sabse chhote kram me badal chuka hota hai. To C++ me poori samasya ek call hai. Phir bhi ise ek baar haath se likhna faayde ka hai: interviewer poochhega, Java aur Python me aisa function nahi, aur agli samasyaon (`k`-va kram, kram ki rank) ke liye steps samajhne honge. Hamara C++ reference baaki languages se milne ke liye ise haath se likhta hai.

#### Ek galat mod jo dekhne laayak hai

Pehli galti pivot walk me `>=` ki jagah `>` hai, aksar step 2 me `<=` ki jagah `<` ke saath. Alag numbers ke saath kuch nahi badalta, isliye ye pehla sample paas kar leta hai. `4 4` par ye `i = 0` par rukta hai, `j = 1` paata hai (kyunki `4 < 4` false hai), barabar values swap karta hai, aur `next 4 4` print karta hai. `1 3 2 1` par step-2 walk aakhri 1 par rukta hai, jo pivot ke barabar hai, do 1 swap karta hai, aur `next 1 1 2 3` print karta hai, input se chhota kram. **Seekh: jab values repeat ho sakti hain, har comparison ko ek barabar jodi par jaancho. "Bada nahi" matlab `<=`, "chhota nahi" matlab `>=`.**

Doosri galti hai bada value tail ke **left** se dhoondhna. Tail neeche jaati hai, to left se pehla bada value hamesha `a[i + 1]` hai, **sabse bada** wala. `1 3 2` par ye `3 1 2` deta hai, phir reverse `3 2 1` deta hai. Hum `2 1 3` aur `2 3 1` ke upar se kood gaye. **Seekh: pivot ko jitna kam ho sake utna badhna hai, to sabse chhota bada value lo, jo girti tail me sabse right wala hai.**

Teesri galti hai wrap ko alag case maanna aur array badalna bhool jaana: "pivot nahi, to `false` lautao". Shabd sahi hai, par numbers abhi bhi aakhri kram hain: `wrapped 1 2 3` ki jagah `wrapped 3 2 1`. **Seekh: step 3 ko `i = −1` par bhi chalne do. Ek reverse dono case sambhal leta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya pivot walk `n − 2` se shuru hota hai aur `>=` use karta hai? Haan.
- Kya walk `a[i]` padhne se pehle `i >= 0` check karta hai? Haan, `&&` use `−1` par rok deta hai.
- Kya step 2 `n − 1` se shuru hota hai aur `<=` use karta hai? Haan. Ye hamesha kisi `j > i` par rukta hai, kyunki `a[i + 1] > a[i]`.
- Kya reverse `i + 1` se shuru hota hai, `i = −1` par bhi? Haan.
- Kya result `i >= 0` hai, jab `i` ko aur kuch nahi badalta? Haan.
- Kya input tezi se padha jaata hai aur output ek baar banta hai? Haan: `10^4` lines tak.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain. Frames pivot tak ki chaal, swap, reverse, aur `3 2 1` ka wrap dikhate hain.

[[visual:next-roll-dry-run]]

### Time complexity kya hai?

Har step zyada se zyada `n` jagah par ek walk hai: pivot walk, `j` walk aur reverse. To ek roll number `O(n)` leta hai, aur poori file `O(sum of n) = O(7 · 10^4)`. Time complexity isse behtar nahi ho sakti, kyunki hume kam se kam har number padhna aur print karna hai. Brute force har roll number ke liye `O(n! · n)` leta.

### Space complexity kya hai?

Array ke alawa `O(1)`: kuch indices. Kuch copy nahi hota, sab kuch usi jagah swap hota hai.

### Dilchasp observations

- Pivot aksar right kinaare ke paas hota hai. Alag numbers ke saare `n!` kramon par, har step ka average kaam ek chhota constant hai, to loop me next permutation call karne se saare kram `O(n!)` time aur printing me list ho jaate hain.
- Sorted array se shuru karke ise tab tak call karo jab tak ye `false` na lautaye, to har **alag** kram theek ek baar list hota hai, repeats ke saath bhi.
- Pichhla kram iska mirror hai: left chalo jab tak `a[i] <= a[i + 1]`, `a[i]` se **chhote** sabse right wale value se swap karo, reverse karo.
- Agla kram seating recursion ki agli **leaf** hai. Pivot wo frame hai jahan recursion upar jaana band karti.

### Aam galtiyan

- `>=` ki jagah `>`, ya `<=` ki jagah `<`: repeats par galat jawab.
- Left se pehla bada value: kai kramon ke upar se chhalaang.
- Wrap par reverse nahi: aakhri kram sabse chhote ki tarah print.
- Tail ko reverse karne ki jagah sort karna: sahi, par bina wajah dheema.
- Saare kram list karna: lambe roll numbers ke liye bekaar.

### Hamare tests kaunse edge cases jaanchte hain

`n = 1`; do numbers dono taraf; saare numbers barabar; do barabar numbers; tail me barabar numbers (`1 2 2`); repeat wala aakhri kram; bilkul pehli jagah par pivot aur lambi tail; aisi tail jisme sabse chhota bada value pehla bada value nahi; `10^9` tak ke values; 70000 numbers ka ek roll number; aur `10^4` roll numbers, sabse lamba output.

### Interview follow-ups

- "Iski jagah pichhla kram print karo." Comparisons palto, jaisa observations me hai.
- "Ek number diya hai, usi digits wala agla bada number print karo." Digits par wahi teen steps; wrap nahi hai, to "none" bolo. Ye is chapter me `next-bigger-same-digits` hai.
- "`n!` tak ke `k` ke liye seedha `k`-va kram print karo." `k` calls ki jagah factorial number system use karo: `kth-arrangement-of-letters`.
- "Is kram ki position kya hai?" Jagah dar jagah chhote kram gino: `rank-of-arrangement`.
- "Bina recursion ke saare kram print karo." Sort karo, phir print karo aur next permutation call karo jab tak wo `false` na lautaye.

**Reflection: seating samasya ki recursion har kram list karne ke liye ek tree me chalti hai; next permutation us chaal ka ek step hai jo seedha array par hota hai, aur pivot theek wo frame hai jahan recursion wapas neeche mudti.**
