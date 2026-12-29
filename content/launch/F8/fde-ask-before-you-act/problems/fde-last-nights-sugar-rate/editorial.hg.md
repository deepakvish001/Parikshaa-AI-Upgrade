## Samasya

**Order tabhi karo jab yes chal raha ho aur rate us se upar na ho jo Harish ne dekha.**

```text
Input
1
{"tries": 2, "look": 5, "rates": [[0, 4180], [400, 4310]], "answers": [{"after": 60, "late": 600, "yes": true, "good_for": 300}, {"after": 30, "late": 0, "yes": true, "good_for": 300}]}

Output
{"asked": [4180, 4310], "end": "placed", "placed": [[705, 4310]]}
```

Pehla yes 365 par khatam hua aur message 665 par aaya. Doosra yes jaldi aata hai, aur order 705 par jaata hai.

## Samasya samjho

- `at` wo time hai jab usne dabaya, wo nahi jab message mila.
- Mill se poochhne mein bhi time lagta hai, isliye ghadi uske baad dekhi jaati hai.
- Kam rate chalta hai: wo us rate tak dene ko raazi tha jo usne dekha.

> **Note:** Check aur order ke beech phir bhi chhota sa gap hai. Isliye achhe order systems order ke saath sabse upar ka allowed rate aur aakhri allowed time bhi lete hain.

## Hal tak pahuncho

### Example 1: ek raincoat jo 8 baje khatam hone wale coupon se kharida

0 par poochha, 10 par dabaya, 60 second chalta hai, yaani 70 tak. Message 50 par aata hai, mill 65 par jawab deti hai aur rate 5 kam hai. 65 70 se pehle hai: order kam rate par jaata hai.

**Kyun ye example?** Isme chaaron time hain, aur unme se sirf ek 70 se milaya jaata hai.

### Brute force

Case se saare chakkaron ki table nikalo aur pehla sahi chakkar padh lo. Asli desk aisa nahi kar sakti, kyunki use kal ke jawab nahi pata.

### Optimal

`tries` baar loop chalao. Jo rate haath mein hai uske saath poochho aur no par ruko. Naya rate lo, phir rate aur `desk.now()` dono milao. Ek bhi fail ho to naya rate agle sawaal ka rate hai.

## Code likho

Input padho, `buy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) calls per case hai aur extra space O(1) hai.

Aam galti: Pehle time jaanchna aur mill se baad mein poochhna. Har slow kaam check se pehle hona chahiye, check aur write ke beech kuch nahi.

**Purana yes ek sawaal hai, jawab nahi.**
