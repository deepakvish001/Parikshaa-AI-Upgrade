## Samasya

**`k` ka har wo multiple `k`, `2k`, `3k`, … chhapo jo zyada se zyada `n` hai, ek line me single spaces ke saath. Agar `k` > `n`, to khaali line chhapo.**

```text
Input:  12 3
Output: 3 6 9 12
```

Yahan loop 1 se nahi chalta. Wo `k` se koodta hai. Isse sire galat karna aur aasaan ho jaata hai, kyunki tum aakhri value ko bas dekhkar nahi pehchaan sakte. Pehli value `k` honi chahiye, 0 nahi. Aakhri value wo sabse bada multiple hona chahiye jo zyada se zyada `n` ho, aur jab bhi `k` `n` ko divide kare, wo khud `n` hota hai.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `n` aur `k`. Starter ne inhe pehle se `n` aur `k` naam ke `int` variables me padh liya hai.

- Kya `k` 1 ho sakta hai? **Haan.** Tab 1 se `n` tak har paudha chhapta hai.
- Kya `k` `n` ke barabar ho sakta hai? **Haan.** Tab sirf `n` chhapta hai.
- Kya `k` `n` se bada ho sakta hai? **Haan.** Tab koi number nahi chhapta, aur output ek khaali line hai.
- Kya kabhi 0 chhapta hai? **Nahi.** Paudhe 1 se numbered hain. Pehla chhapne wala paudha `k` hai.
- Zyada se zyada kitne numbers? 100000, kyunki `n / k` ≤ 100000.

**Output.** Ek line. Numbers chhote se bade jaate hain, do numbers ke beech bilkul 1 space. `10 4` ke liye line `4 8` hai.

**Process.** `m` ko `k` se shuru karo. Jab tak `m` zyada se zyada `n` hai, `m` chhapo aur usme `k` jodo. Pehle number ko chhodkar har number se pehle space chhapo.

> **Note:** Chhapne ke liye bilkul `n / k` numbers hain, poore number wale bhaag ke saath. `12 3` ke liye ye 4 numbers hain; `10 4` ke liye 2; `5 7` ke liye 0. Apne output ke numbers gino aur milao.

## Hal tak pahuncho

Chalo Kamala ki row ke saath chalkar haath se paudhe chunte hain.

**Udaharan 1:** `12 3` → `3 6 9 12`

Kyun ye example? Ye pehla sample hai, aur `k` `n` ko divide karta hai. Row ka aakhri paudha, 12, ek multiple hai, isliye use chhapna zaroori hai. `m < n` wala loop 9 par ruk jaata hai.

**Udaharan 2:** `10 4` → `4 8`

Kyun ye example? Yahan `k` `n` ko divide nahi karta. Loop isliye khatam hota hai kyunki agli value, 12, 10 se aage hai. Ye dikhata hai ki aakhri chhapi value hamesha `n` nahi hoti.

**Udaharan 3:** `5 7` → (khaali line)

Kyun ye example? Pehla multiple, 7, pehle hi 5 se aage hai. Loop ko 0 round chalna chahiye. Program phir bhi line ka ant chhapta hai, isliye output 1 khaali line hai.

**Udaharan 4:** `1000000 10` → `10 20 30 … 1000000`

Kyun ye example? Ye sabse zyada numbers hain jitne allowed hain: 100000. Loop tez hai, par output lamba hai, isliye use ek saath banakar chhapna chahiye.

**Observations.**

- Pehli value `k` hai, isliye shuruaat `m = k` hai.
- Kadam `k` hai, isliye update `m += k` hai.
- Aakhri value ko `n` hone ki chhoot honi chahiye, isliye condition `m <= n` hai.
- Jab `k` > `n`, condition `k <= n` turant false hai. Loop khud hi 0 round chalta hai. Koi alag `if` nahi chahiye.

### Brute force

Sabse seedha tareeka hai har paudha dekhna aur use test karna:

```text
READ n, k
picked ← empty list
FOR s FROM 1 TO n (both included):
    IF s MOD k = 0:
        ADD s TO picked
PRINT picked, joined by single spaces
```

Ye saare `n` paudhe dekhta hai, jabki unme se sirf `n / k` chune jaate hain. Jab `k` bada ho, iske zyaadatar round kuch nahi karte. Phir bhi ye accha check hai, kyunki ye shuruaat aur kadam sahi hone par tika nahi hai.

### Optimal

Ek multiple se agle par kood jao:

```text
READ n, k
first ← true
m ← k
WHILE m <= n:
    IF NOT first: PRINT " "
    PRINT m
    first ← false
    m ← m + k
PRINT end of line
```

C, C++, Java aur JavaScript me loop ki line `for (int m = k; m <= n; m += k)` hai. Python me ye `for m in range(k, n + 1, k)` hai. Loop bilkul `n / k` round karta hai.

**Ek galat mod: `m < n`.** Ye doosra sample, `10 4`, pass karta hai, kyunki 10 4 ka multiple nahi hai. Pehla sample, `12 3`, fail karta hai: ye `3 6 9` chhapta hai aur 12 kho deta hai. Ye wo chupa hua off-by-one hai jo aadhe inputs par chhup jaata hai.

**Ek aur galat mod: 0 se shuru karna.** Bahut se loops 0 se shuru hote hain, isliye `m = 0` normal lagta hai. Par 0 har number ka multiple hai, isliye wo chhap jaata hai: `0 4 8`. Kamala ki row me koi paudha 0 nahi hai. Pehli value wala sawaal poochho: kya mera pehla chhapa number sach me wahi pehla paudha hai jo mujhe chahiye?

**Teesra galat mod: rounds ginna.** Kuch log `for i in range(1, n // k)` likhte hain aur `i * k` chhapte hain. Rounds 1 se `n / k` tak hone chahiye, dono shamil, par `range` `n // k` se pehle ruk jaata hai. Aakhri multiple hamesha kho jaata hai.

> **Note:** Koodne wale loop ke liye sirf pehle round nahi, aakhri 2 round bhi trace karo. `m < n` ka bug sirf bilkul aakhri round par dikhta hai.

## Code likho

Submit se pehle ye check karo:

- Kya `m` `k` se shuru hota hai, 0 ya 1 se nahi?
- Kya condition `m <= n` hai?
- Kya `m` har round `k` se badhta hai?
- Kya numbers ke beech bilkul 1 space hai, aur pehle se pehle koi nahi?
- Kya `5 7` khaali line chhapta hai, aur `7 7` `7` chhapta hai?
- Python me kya ye `range(k, n + 1, k)` hai?

[[code-tabs]]

C aur C++ tabs chalte-chalte chhapte hain aur spaces ke liye ek `first` flag use karte hain. Java tab line ko ek `StringBuilder` me ikattha karta hai, aur Python aur JavaScript tabs ek list banakar use spaces se jodte hain. Sab loop ke baad line ka ant chhapte hain, tab bhi jab loop 0 round chala.

## Jaancho aur seekho

Chalo code ko pehle sample, `12 3`, par dry-run karte hain.

[[visual:kth-dry-run]]

| Round | m | m <= 12? | ab tak ki line |
|---|---|---|---|
| 1 | 3 | haan | 3 |
| 2 | 6 | haan | 3 6 |
| 3 | 9 | haan | 3 6 9 |
| 4 | 12 | haan | 3 6 9 12 |
| – | 15 | nahi: ruko | 3 6 9 12 |

4th round wahi hai jise `m < n` chhod deta, kyunki `12 < 12` false hai. `m <= n` ke saath wo chalta hai, aur 12 chhapta hai.

> **Note:** Invariant hai: "ab tak ki line me `k` ka har wo multiple hai jo `m` se chhota hai". Shuruaat me `m = k`, aur `k` se neeche `k` ka koi positive multiple nahi hai, isliye khaali line sahi hai. Jab loop rukta hai, `m` `n` se aage hai, isliye line me `n` tak ka har multiple hai.

**Time complexity (samay) kya hai?** O(n / k): har chhape number ka 1 round. Brute force O(n) hai, kyunki wo har paudha dekhta hai. Yahan `n / k` zyada se zyada 100000 hai, isliye dono tez hain, par jab `k` bada ho to koodne wala loop bahut kam kaam karta hai.

**Space complexity kya hai?** C aur C++ tabs ke liye O(1), jo chalte-chalte chhapte hain. Jo tabs pehle line banate hain, wo output ke liye jagah lete hain, O(n / k).

**Dilchasp observations.**

- Chhapi values ki ginti poore number wale bhaag ke saath `n / k` hai. Ye "kitne multiples" ka formula hai, aur loop ki jaldi jaanch hai.
- Aakhri chhapi value `(n / k) × k` hai. Ye bilkul `n` ke barabar tab hoti hai jab `n % k == 0`.
- 0 round chalne wala loop normal hai. Sahi shuruaat aur condition bina extra code ke khaali case sambhal lete hain.

**Aam galtiyan.**

- `m < n` likhna, jo `k` ke `n` ko divide karne par `n` kho deta hai.
- `m = 0` se shuru karna, jo ek 0 chhapta hai.
- `m += k` ki jagah `m++` kadam lena, jo har number chhapta hai.
- Aakhri number ke baad space lagakar uski chinta karna. Judge aakhir ke spaces ignore karta hai, par pehle number se pehle space asli content hai aur galat hai.
- `k` > `n` par khaali line ki jagah kuch bhi na chhapna.

**Related problems.** `inclusive-seat-range` `f` se `l` tak 1 ka kadam leta hai aur ginti aur jod maangta hai. `fix-the-sum-loop` tumhe galat seema wala ek loop deta hai jise dhoondhkar theek karna hai.

**Interview follow-up.** `k` ke multiples bade se chhote kaise chhapoge, sabse bada pehle? `(n / k) × k` se shuru karo, `m >= k` tak chalte raho, aur `m -= k` se kadam lo. `10 4` trace karo: 8 se shuru, phir 4, phir 0 par ruko.

**Koodne wale loop ke liye pehli value (`k`, 0 nahi) aur aakhri value (`n` tak, wo bhi shamil) poochho: `for m = k; m <= n; m += k`.**
