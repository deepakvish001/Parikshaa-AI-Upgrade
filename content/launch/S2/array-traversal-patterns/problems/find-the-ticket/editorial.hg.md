## Samasya

**Hume `n` coupon numbers ka ek board milta hai, jinme dohraav ho sakta hai, aur `q` bole gaye numbers. Har ek ke liye function `findTicket(a, x)` ko us number wale pehle coupon ki position lautani hai, ya `-1` agar aisa koi nahi.**

```text
Input                       Output
6                           2
402 715 388 715 120 905     1
3                           -1
715
402
999
```

`715` positions 2 aur 4 par hai, to pehla `2` hai. `402` position `1` par hai. Kisi ke paas `999` nahi, to `-1`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Search me hamesha do cheezein poochho: "kai match hon to kaunsa?" aur "koi na ho to kya lautaun?"

Chalo statement ko uske **key hisson** me todte hain:

- Board `a` ek baar milta hai, aur phir **kai** bole gaye numbers. Har ek alag search hai.
- Hume **position lautani hai**, 1 se gini hui. Box `i` position `i + 1` hai.
- Agar number board par **ek se zyada baar** hai, to hume **pehla** chahiye.
- Agar number **nahi hai**, to hum **-1** lautate hain, 0 nahi. Ye zaroori hai: 0 ek jawab jaisa dikhta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int findTicket(const vector<long long>& a, long long x) {
    // walk the boxes; on a match, return its position
    return -1;  // reached only when nothing matched
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (board aur ek number), bahar kya aata hai (ek position ya `-1`), aur `-1` bilkul aakhir me aata hai.

### Board ke baare me sawaal

- Kya board khaali ho sakta hai? **Nahi**. Kam se kam 1 coupon.
- Kitna lamba? **2000 tak.**
- Kya numbers dohra sakte hain? **Haan**.
- Kya ye sorted hai? **Nahi**. Coupons usi kram me hain jisme bike.

### Bole gaye numbers ke baare me sawaal

- Kitne? **2000 tak.**
- Kya bola gaya number board par na ho, aisa ho sakta hai? **Haan**.
- Kya ek hi number do baar bola ja sakta hai? **Haan**. Har baar jawab do.

> **Note:** "Kya ye sorted hai?" har search ke liye zaroori hai. Sorted data par ek bahut tez search hota hai jo aage ka chapter sikhata hai; unsorted data ka matlab hai hum chalenge.

### Output ke baare me sawaal

- Har bole gaye number ki ek line. Har line `1` se `n` tak, ya `-1`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
402 715 388 715 120 905,  x = 715   ->  2
```

**Kyun ye example?** Number do baar aata hai. Ye jaanchta hai ki hum pehle par rukein.

```text
402 715 388 715 120 905,  x = 999   ->  -1
```

**Kyun ye example?** Number gayab hai. Ye kehne se pehle hume saare chhe box jaanchne honge.

```text
402 715 388 715 120 905,  x = 402   ->  1
```

**Kyun ye example?** Match box 0 me hai. Loop index 0 se shuru hona chahiye, aur jawab position 1 hai, 0 nahi.

Haath se chalane ke liye hum pehla sample lenge: ek hi board par teen search, ek beech me, ek aage, ek gayab.

Kuch observations:

- Board sorted nahi hai, isliye number kisi bhi box me ho sakta hai. Sabse bure case me hum saare `n` box dekhte hain.
- Box 0 se chalne par, jo **pehla** box match kare wahi pehla coupon hai. Agar hum wahin ruk jaayein, to baad ke dohraav hume kabhi uljha nahi sakte.
- "Nahi mila" sirf aakhri box ke **baad** tay ho sakta hai.

### Brute force

Seedha idea: har bole gaye number ke liye wo saari positions jama karo jahan wo hai, phir sabse chhoti print karo.

```python
places = [i + 1 for i in range(n) if int(a[i]) == int(x)]
print(min(places) if places else -1)
```

Ye sahi hai. Par ye hamesha poora board chalta hai, tab bhi jab number box 0 me ho, aur matches ki ek list banata hai jise hum zyadatar phenk dete hain.

### Optimal

Hum lesson ka **linear search** lete hain: box 0 se chalo, aur jis pal `x` mile, lauta do.

```python
def find_ticket(a, x):
    for i in range(len(a)):
        if a[i] == x:
            return i + 1
    return -1
```

Chalo board `402 715 388 715 120 905` par haath se chalate hain, index 0 se:

- `x = 715`: `i = 0`, `402 == 715`? Nahi. `i = 1`, `715 == 715`, haan: `1 + 1 = 2` lautao. Box 3 me bhi `715` hai, par hum wahan kabhi nahi pahunchte.
- `x = 402`: `i = 0`, `402 == 402`, haan: `1` lautao.
- `x = 999`: `i = 0` se `i = 5` tak koi box match nahi karta. Loop khatam hota hai, aur tab jaakar hum `-1` lautate hain.

Jawab `2`, `1`, `-1` hain.

Ek galat raasta jo dekhna chahiye: hum rukna bhool jaate hain, aur har match par `pos = i + 1` likhte hain. `715` ke liye walk box 3 tak chalta hai aur hum `4` lautate hain, yaani **aakhri** coupon. **Seekh: jab problem pehla maange, to pehle match par lautao.**

Doosra galat raasta: hum loop ke andar `else return -1;` likhte hain. `715` ke liye box 0 match nahi karta, to hum turant `-1` lauta dete hain, box 1 dekhe bina. **Seekh: -1 loop ke baad jaata hai, kyunki "nahi hai" ke liye har box jaanchna padta hai.**

Teesri chook "nahi mila" ke liye `0` lautana hai. Harness `0` print karta hai, par jawab `-1` hona chahiye.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop box `0` se shuru hota hai aur `i < n` tak chalta hai? Haan.
- Kya match par turant `i + 1` lautate hain? Haan.
- Kya `return -1` loop ke baad hai, andar nahi? Haan.
- Kya hum `a[i] == x` compare karte hain, do `=` ke saath? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye tay karne me tha ki do `return` kahan jaayein.

## Jaancho aur seekho

Chalo code ko pehle sample par kadam-kadam dekhte hain: har search kaunsa box dekhta hai, aur kahan rukta hai.

[[visual:find-ticket-dry-run]]

### Time complexity kya hai?

Ek search `n` box tak dekhta hai, isliye wo `O(n)` hai. `q` searches ke saath Time complexity `O(n · q)` hai, zyada se zyada `2000 · 2000 = 4 · 10^6` comparisons, jo har bhasha me tez hai.

### Space complexity kya hai?

`O(1)` extra: bas loop index.

### Dilchasp observations

- Jaldi wala `return` ek muft `break` hai: ye loop aur function dono saath khatam karta hai.
- `return -1` ki jagah hi sahi search aur ek box ke baad haar maanne wale search ka poora fark hai.
- **Aakhri** match dhoondhna ho, to aakhir se chalo, ya chalte raho aur sabse naya `i` yaad rakho.

### Aam galtiyan

- Pehle ki jagah aakhri match rakhna.
- Number na milne par `0` lautana.
- Loop ke andar `else return -1`.
- Position `i + 1` ki jagah box `i` lautana.

### Hamare tests kaunse edge cases jaanchte hain

Ek coupon mila aur nahi mila, do barabar coupons, har coupon barabar, pehle box aur aakhri box me match, kai baar bole gaye numbers, har bola gaya number gayab, aur `2000` coupons ke board par `2000` searches.

### Interview follow-ups

- "Ab 10^5 coupons aur 10^5 searches hain." `O(n · q)` `10^10` ban jaata hai, bahut dheema. Positions ke saath ek copy sort karo aur binary search lagao, ya har number ki pehli position hash map me rakho.
- "Lautao ki kitne coupons par wo number hai." Ruko mat: har match gino.

**Reflection se seekh purane idea se judti hai: linear search array par seedha loop hai, ek jaldi exit aur "nahi hai" ke liye ek jawab ke saath.**
