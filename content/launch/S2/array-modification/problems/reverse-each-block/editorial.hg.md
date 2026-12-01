## Samasya

**Hume `n` roll numbers ki ek line aur ek group size `k` milta hai. Line ko aage se `k` boxes ke blocks me kaatte hain, aur aakhri block chhota ho sakta hai. Har block ko in place ulta karna hai, chhote wale ko bhi, function `reverseBlocks(a, k)` aur helper `reverseRange(a, left, right)` ka use karke.**

```text
Input                       Output
8 3                         13 12 11 16 15 14 18 17
11 12 13 14 15 16 17 18
```

Blocks hain `11 12 13`, `14 15 16` aur chhota block `17 18`. Har ek ghoom jaata hai: `13 12 11`, `16 15 14` aur `18 17`. Blocks apni jagah par rehte hain; sirf har block ke andar ka kram badalta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jo samasya "bas ulta karo" jaisi lagti hai, uska asli test aksar kinaaron par chhupa hota hai: yahan aakhri block aur aisa `k` jo `n` se bada ho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume line ke aage se peeche tak `n` **roll numbers** milte hain, aur ek **group size `k`**.
- Blocks **aage se** kaate jaate hain: boxes `0` se `k - 1`, phir `k` se `2k - 1`, aur aise hi aage. Ye zaroori hai: hum peeche se nahi kaatte.
- **Aakhri block `k` se chhota ho sakta hai**, aur wo **bhi ulta hota hai**. Yahi is samasya ka jaal hai.
- Hum array ko **in place** badalte hain. Hamara function lautne ke baad harness `a` print karta hai.
- **Blocks nahi hilte**. Block 1 ab bhi pehla hai aur block 2 ab bhi doosra. Sirf har block ka andar ka hissa ulta hota hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void reverseRange(vector<int>& a, int left, int right) {
    // reverse only a[left..right], with two pointers
}

void reverseBlocks(vector<int>& a, int k) {
    // for every block: find its first and last box, then call reverseRange
}
```

Functions ke andar ka code abhi nahi pata. Par ye pata hai ki plan ki do parten hain: ek chhota auzaar jo **ek range** ulta karta hai, aur ek loop jo tay karta hai ki **kaunse ranges**. Dono functions `a` ko reference (`&`) se lete hain kyunki wo caller ki line badalte hain. Kaam ko aise baantna wahi aadat hai jo `maxOfThree` ke andar `maxOfTwo` me thi: ek function, ek kaam.

### Line ke baare me sawaal

- Kya line khaali ho sakti hai? **Nahi**. Kam se kam 1 student hota hai.
- Kitni lambi ho sakti hai? **10^5 students tak.**
- Kya do roll numbers barabar ho sakte hain? **Haan**. Har box apni value ke saath chalta hai, isliye barabar values ke liye kuch alag nahi karna.
- Roll number kitna bada hai? **1 se 10^6 tak.** `int` kaafi hai: hum numbers sirf hilaate hain, kabhi jodte nahi.

### `k` ke baare me sawaal

- Kya `k` `1` ho sakta hai? **Haan**. Tab har block me ek box hai, aur ek box ulta karne se kuch nahi badalta. Jawab input ke barabar hai.
- Kya `k` `n` ke barabar ho sakta hai? **Haan**. Tab ek hi block hai, poori line, aur jawab poori line ulti hai.
- Kya `k` `n` se bada ho sakta hai? **Haan**, `10^5` tak, jabki `n` `1` bhi ho sakta hai. Tab pehla block hi chhota aakhri block hai. Use bhi ulta karna hai.
- Kya `n` ka `k` ka multiple hona zaroori hai? **Nahi**. Jab nahi hota, to aakhri block me `n % k` boxes hote hain.

> **Note:** Ye sawaal chhote lagte hain, par har ek ek test case hai. "Agar `k > n` ho to?" se doosra sample banta hai. "Agar `n` `k` ka multiple na ho to?" se pehla. Agar ye sawaal code se pehle poochh lo, to test list aur code ek saath likhte ho.

### Output ke baare me sawaal

- Ek line, `n` numbers, single spaces, aakhir me space nahi. Harness ise print karta hai.
- Kuch joda ya hataya nahi jaata. Jawab unhi `n` values ka naya kram hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 8, k = 3:  11 12 13 14 15 16 17 18   ->  13 12 11 16 15 14 18 17
```

**Kyun ye example?** Isme do poore blocks hain aur `2` ka ek chhota block. Ye pehla sample hai, pattern dikhane ke liye kaafi bada hai aur dimaag me rakhne ke liye kaafi chhota. Haath se chalane ke liye hum isi ko lenge.

```text
n = 5, k = 7:  4 9 2 6 1   ->  1 6 2 9 4
```

**Kyun ye example?** Yahan `k` `n` se bada hai. Sirf ek block hai, aur wo chhota hai. Jo loop sirf "poore" blocks sambhaalta hai, wo yahan kuch nahi karta aur line ko waisa hi print kar deta hai.

```text
n = 6, k = 2:  1 2 3 4 5 6   ->  2 1 4 3 6 5
```

**Kyun ye example?** `n` `k` ka multiple hai, isliye koi chhota block nahi. Jo hal chhota block bhool jaata hai, wo bhi ye pass kar leta hai. Isiliye hum kabhi sirf "achhe" numbers se test nahi karte.

```text
n = 7, k = 3:  1 2 3 4 5 6 7   ->  3 2 1 6 5 4 7
```

**Kyun ye example?** Aakhri block me theek ek box hai. Ek box ulta karne se kuch nahi badalta, isliye chhota block chhodne wala hal ise bhi kismat se pass kar leta hai. Par jo hal block ka end clamp nahi karta, wo yahan line ke aage padhta hai.

Kuch observations:

- Blocks `0`, `k`, `2k`, `3k`, ... par shuru hote hain, aur hum **tab tak chalte hain jab tak start `n` se chhota hai**.
- `start` par shuru hone wala poora block `start + k - 1` par khatam hota hai.
- Aakhri block `n - 1` par khatam hota hai, jo line ka aakhri box hai, chahe `start + k - 1` usse bada ho.
- To har block ka end `start + k - 1` aur `n - 1` me se **chhota** hai. Code me: `end = min(start + k, n) - 1`.
- Blocks kabhi ek doosre par nahi chadhte. Ek block ulta karne se koi doosra block nahi chhua jaata, isliye kis kram me unhe sambhaalein, isse fark nahi padta. Hum left se right chalte hain kyunki ye natural hai.

### Brute force

Sabse seedha idea: line ko tukdon me kaato, har tukda ulta karke nayi list me daalo, aur tukde jod do.

```python
out = []
for start in range(0, n, k):
    out += a[start:start + k][::-1]
```

Yahan Python slicing madad karti hai: `a[start:start + k]` khud list ke aakhir par ruk jaata hai, isliye chhota block muft me sambhal jaata hai. Ye sahi hai, aur `O(n)` hai. Par ye size `n` ka doosra array banata hai, aur samasya line ko **in place** badalne ko kehti hai. C++ ya Java me muft slicing bhi nahi hai: copy wale loops aur `min` humein khud likhne padte, aur tab asli kaam to ho hi gaya. To chalo asli kaam seedha karte hain.

### Optimal

**Kadam 1: ek auzaar jo ek range ulta kare.** Lesson ne poore array ko do pointers se ulta kiya tha: `left = 0`, `right = n - 1`, swap karo, aur `left < right` tak andar chalo. Sirf ek hissa ulta karne ke liye hum pointers ko us hisse ke siron se shuru karte hain.

```python
def reverse_range(a, left, right):
    while left < right:
        a[left], a[right] = a[right], a[left]
        left += 1
        right -= 1
```

Ye lesson wala loop hi hai, do naye parameters ke saath. Jab `left == right` (ek box ki range) ya `left > right` (khaali range), to loop kuch nahi karta, jo bilkul sahi hai.

**Kadam 2: blocks par loop.** Starts `0, k, 2k, ...` chalte hain, aur har end aakhri box par clamp hota hai.

```python
def reverse_blocks(a, k):
    n = len(a)
    for start in range(0, n, k):
        end = min(start + k, n) - 1
        reverse_range(a, start, end)
```

Chalo pehle sample par haath se chalate hain, `n = 8`, `k = 3`, `a = 11 12 13 14 15 16 17 18`, index `0` se shuru karke:

- `start = 0`: `end = min(3, 8) - 1 = 2`. Boxes `0` se `2` ulta karo. `left = 0`, `right = 2`: swap, to `a[0] = 13` aur `a[2] = 11`. Ab `left = 1`, `right = 1`, aur `1 < 1` false hai. Beech ka box `12` wahin rehta hai. Line hai `13 12 11 14 15 16 17 18`.
- `start = 3`: `end = min(6, 8) - 1 = 5`. Boxes `3` aur `5` swap karo: `a[3] = 16`, `a[5] = 14`. Box `4` wahin rehta hai. Line hai `13 12 11 16 15 14 17 18`.
- `start = 6`: `end = min(9, 8) - 1 = 7`. Yahan clamp kaam karta hai: `start + k - 1` `8` hota, jo koi box nahi hai. Boxes `6` aur `7` swap karo: `a[6] = 18`, `a[7] = 17`. Line hai `13 12 11 16 15 14 18 17`.
- `start = 9`: `9 < 8` false hai, isliye loop ruk jaata hai.

Jawab `13 12 11 16 15 14 18 17` hai, expected output jaisa hi.

Ab doosra sample, `n = 5`, `k = 7`, `a = 4 9 2 6 1`:

- `start = 0`: `end = min(7, 5) - 1 = 4`. Boxes `0` se `4` ulta karo: `0` aur `4` swap, phir `1` aur `3`; box `2` wahin rehta hai. Line hai `1 6 2 9 4`.
- `start = 7`: `7 < 5` false hai, isliye loop ruk jaata hai.

Jawab `1 6 2 9 4` hai. Ek `min` ne chhota block aur `k > n` wala case dono sambhaal liye.

> **Note:** Jab kisi formula me kinaare par special case ho, to aisa ek expression dhoondhne ki koshish karo jo dono ko dhak le. Yahan `min(start + k, n) - 1` poore block ke liye `start + k - 1` deta hai aur chhote block ke liye `n - 1`. `if` ki jagah ek line, aur bhoolne ke liye koi case nahi.

**Galat raaste jo dekhne chahiye.** Yahan teen galtiyan hain jo log baar-baar karte hain, aur har ek kuch tests pass kar leti hai.

1. **Chhota block chhod dena.** Aksar pehla loop hota hai "har poore block ke liye": `for (start = 0; start + k <= n; start += k)`. Ye `11 12 13` aur `14 15 16` ulta karke ruk jaata hai, to `17 18` waisa hi rehta hai: output `13 12 11 16 15 14 17 18` aata hai. Doosre sample par ye kuch bhi nahi karta. Ye har wo test pass karta hai jisme `n` `k` ka multiple ho, aur har wo test jisme chhote block me sirf ek box ho.
2. **Poora array ulta karna.** Kuch log "ulta karo" padhte hain aur poori line ek baar ulta kar dete hain. Pehle sample par isse `18 17 16 15 14 13 12 11` milta hai. Ye sirf tab pass hota hai jab `k ≥ n`, jaise doosra sample, jisse ek pal ke liye ye sahi lagta hai.
3. **End ko clamp na karna.** `end = start + k - 1` ke saath pehle sample ke aakhri block ko `end = 8` milta hai. Box `8` hai hi nahi. Java pehle swap par `ArrayIndexOutOfBoundsException` phenkta hai; C++ aisi memory padhta aur likhta hai jo vector ka hissa nahi, jo undefined behaviour hai aur kachra print kar sakta hai ya crash ho sakta hai.

**Seekh: jab array ko `k` size ke tukdon me kaato, to aakhri tukda haath se jaancho. Uska end `min(start + k, n) - 1` hai, aur wo baaki har tukde ki tarah ulta hota hai.**

Chalo jo mila uska recap karte hain:

1. Ek chhota auzaar `reverseRange` array ke kisi bhi hisse ko do pointers se ulta karta hai.
2. Blocks `0, k, 2k, ...` par shuru hote hain jab tak `start < n`.
3. Har block `min(start + k, n) - 1` par khatam hota hai, jo chhote block aur `k > n` ko sambhaalta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `reverseRange` `left < right` tak chalta hai, `left <= right` tak nahi? Haan. `<=` beech ke box ko khud se swap karta, jo nuksaan nahi karta, par `<` saaf rukna hai.
- Kya `left` aur `right` **har** kadam par hilte hain? Haan, har swap ke baad `left++` aur `right--`.
- Kya block loop `start < n` tak chalta hai, `start + k <= n` tak nahi? Haan, isliye chhota block shaamil hai.
- Kya `end` `min(start + k, n) - 1` se clamp hota hai? Haan.
- Kya `start` `k` se badhta hai, `1` se nahi? Haan. `1` se badhne par ek doosre par chadhi hui ranges ulti hoti aur line bigad jaati.
- Kya dono functions `a` ko reference se lete hain? Haan: C++ me `vector<int>&`; Java me `int[]` pehle se caller ke array ki taraf ishaara karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har block kahan shuru aur kahan khatam hota hai, aur kaunse do boxes swap hote hain.

[[visual:reverse-blocks-dry-run]]

### Time complexity kya hai?

Har box theek ek block ka hissa hai. Size `s` ke block me `reverseRange` `s / 2` swaps karta hai, isliye har box zyada se zyada ek baar chhua jaata hai. Saare blocks jodne par kul zyada se zyada `n / 2` swaps hote hain, aur har block ka ek `min`. To time complexity `O(n)` hai, `k` kuch bhi ho. Padhna aur print karna bhi `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: indexes `start`, `end`, `left` aur `right`. Hum caller ka array badalte hain aur kabhi doosra nahi banate.

### Dilchasp observations

- Helper lesson wala reverse hi hai, do parameters jodkar. Kisi auzaar ko thoda zyada general banana (poore array ki jagah ek range) aksar ek hal kiye problem ko kai problems me badal deta hai.
- Jab `k = 1`, har block ek box hai aur kuch nahi hilta. Jab `k ≥ n`, ek block hai aur samasya "poori line ulta karo" ban jaati hai. Hamara ek loop bina `if` ke dono siron ko dhak leta hai.
- Blocks ek doosre se azaad hain. Tum unhe kisi bhi kram me ulta kar sakte ho, alag computers par bhi, aur line wahi milegi.
- Ye kaam do baar karne se original line wapas mil jaati hai: block ko do baar ulta karne se kuch nahi badalta. Ye ek tez self-test hai: apna function ek random line par do baar chalao aur milao.

### Aam galtiyan

- Sirf poore blocks par loop chalana (`start + k <= n`), jo chhote block ko chhod deta hai.
- Poora array ulta karna, jo sirf `k ≥ n` par sahi hai.
- Clamp ke bina `end = start + k - 1`, jo aakhri box ke aage padhta hai.
- `start` ko `k` ki jagah `1` se badhana.
- Swap ko `a[left] = a[right]; a[right] = a[left];` likhna, jisse purana `a[left]` kho jaata hai. Temporary variable ya `swap` use karo.

### Edge cases jo hamare tests jaanchte hain

`k = 1` aur sabse bade `k` ke saath ek student, lambi lines par `k = 1`, `k = n`, `k = n - 1`, `n` se bada `k`, `k` ka multiple `n`, ek box aur do boxes wala aakhri block, saare roll numbers barabar, sabse bada roll number `1000000`, aur chhote, beech ke aur bahut bade `k` ke saath `100000` students wali lines.

### Interview follow-ups

- "Sirf pehle `k` boxes ulta karo aur baaki chhod do." Ek call: `reverseRange(a, 0, min(k, n) - 1)`. Ye hamare bank me `reverse-first-k` problem hai.
- "Har padosi jodi ko swap karo." Ye yahi samasya hai `k = 2` ke saath, aur ye `swap-neighbour-pairs` problem hai.
- "Chhote aakhri block ko waisa hi chhod do." Tab loop ki shart sach me `start + k <= n` hai, aur upar wali galti sahi jawab ban jaati hai. Hamesha jaancho ki kaunsa version poocha gaya hai.
- "Array ko `k` se left rotate karo." Lesson ki teen-reversal wali trick yahi `reverseRange` use karti hai: `a[0..k-1]` ulta karo, `a[k..n-1]` ulta karo, phir poora array ulta karo.

Hamare bank ke related problems, aasan se mushkil: `reverse-the-shelf` (in place ek reverse), `reverse-first-k` (ek range), `swap-neighbour-pairs` (2 ke blocks), aur ye wala (kisi bhi size ke blocks).

**Reflection naye idea ko purane se jodta hai: har block ulta karna lesson ka two-pointer reverse hi hai, har block ke liye ek baar bulaya hua, aur ek `min` jo aakhri block ko line ke andar rakhta hai.**
